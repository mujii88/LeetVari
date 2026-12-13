// Package ratelimit limits how often, and how many at once, a client may use
// the judge endpoints (/run and /submit), which each occupy a sandbox worker.
package ratelimit

import (
	"math"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

// Rule is a token bucket plus a cap on concurrent requests.
type Rule struct {
	PerMinute   float64 // sustained requests per minute
	Burst       float64 // requests allowed back to back
	MaxInFlight int     // requests allowed at the same time
}

// Limiter applies one Rule per key (for example per client IP).
type Limiter struct {
	rule    Rule
	mu      sync.Mutex
	buckets map[string]*bucket
	now     func() time.Time
}

type bucket struct {
	tokens   float64
	last     time.Time
	inFlight int
}

// New returns a Limiter for rule.
func New(rule Rule) *Limiter {
	return &Limiter{rule: rule, buckets: map[string]*bucket{}, now: time.Now}
}

// Acquire takes one token and one in-flight slot for key. On success it
// returns a release func to call when the request finishes. Otherwise it
// returns how long the client should wait before retrying.
func (l *Limiter) Acquire(key string) (release func(), retryAfter time.Duration, ok bool) {
	l.mu.Lock()
	defer l.mu.Unlock()

	now := l.now()
	b := l.buckets[key]
	if b == nil {
		b = &bucket{tokens: l.rule.Burst, last: now}
		l.buckets[key] = b
	}
	perSecond := l.rule.PerMinute / 60
	b.tokens = math.Min(l.rule.Burst, b.tokens+now.Sub(b.last).Seconds()*perSecond)
	b.last = now

	if b.inFlight >= l.rule.MaxInFlight {
		return nil, time.Second, false
	}
	if b.tokens < 1 {
		wait := time.Duration((1 - b.tokens) / perSecond * float64(time.Second))
		return nil, wait, false
	}
	b.tokens--
	b.inFlight++

	var once sync.Once
	return func() {
		once.Do(func() {
			l.mu.Lock()
			b.inFlight--
			l.mu.Unlock()
		})
	}, 0, true
}

// Sweep forgets keys that have been idle for longer than idle and have no
// request in flight, so the map doesn't grow without bound.
func (l *Limiter) Sweep(idle time.Duration) {
	l.mu.Lock()
	defer l.mu.Unlock()
	now := l.now()
	for k, b := range l.buckets {
		if b.inFlight == 0 && now.Sub(b.last) > idle {
			delete(l.buckets, k)
		}
	}
}

// Keys returns the rate-limit identities of a request.
//
// peer is the address that opened the connection. In production the backend
// listens on 127.0.0.1 behind Caddy, which appends that address as the last
// X-Forwarded-For entry; a client cannot forge it. Forwarding headers are
// only honoured on loopback connections. Anything else is keyed by its own
// remote address.
//
// client is the visitor. Requests proxied by Vercel carry X-Vercel-Id, and
// Vercel overwrites X-Forwarded-For with the visitor's address, so the entry
// before the peer is the visitor. Without X-Vercel-Id the client is the peer.
//
// A direct caller can forge X-Vercel-Id and pick its own client key, so the
// caller should also limit by peer.
//
// IPv6 addresses are reduced to their /64 so that one host cannot rotate
// through its own prefix.
func Keys(r *http.Request) (client, peer string) {
	remote := hostOnly(r.RemoteAddr)
	ip := net.ParseIP(remote)
	if ip == nil || !ip.IsLoopback() {
		k := normalize(remote)
		return k, k
	}

	var hops []string
	for _, h := range strings.Split(r.Header.Get("X-Forwarded-For"), ",") {
		if p := net.ParseIP(strings.TrimSpace(h)); p != nil {
			hops = append(hops, p.String())
		}
	}
	if len(hops) == 0 {
		k := normalize(remote)
		return k, k
	}
	peer = normalize(hops[len(hops)-1])
	client = peer
	if r.Header.Get("X-Vercel-Id") != "" && len(hops) >= 2 {
		client = normalize(hops[len(hops)-2])
	}
	return client, peer
}

func hostOnly(addr string) string {
	if h, _, err := net.SplitHostPort(addr); err == nil {
		return h
	}
	return addr
}

func normalize(addr string) string {
	ip := net.ParseIP(addr)
	if ip == nil {
		return addr
	}
	if ip.To4() != nil {
		return ip.String()
	}
	return ip.Mask(net.CIDRMask(64, 128)).String() + "/64"
}
