package ratelimit

import (
	"net/http/httptest"
	"testing"
	"time"
)

func fakeClock(l *Limiter) *time.Time {
	t := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	l.now = func() time.Time { return t }
	return &t
}

func TestTokenBucket(t *testing.T) {
	l := New(Rule{PerMinute: 12, Burst: 12, MaxInFlight: 100})
	now := fakeClock(l)
	for i := 0; i < 12; i++ {
		release, _, ok := l.Acquire("a")
		if !ok {
			t.Fatalf("request %d rejected within burst", i+1)
		}
		release()
	}
	_, wait, ok := l.Acquire("a")
	if ok {
		t.Fatal("13th request in the same instant should be rejected")
	}
	if wait < 4*time.Second || wait > 6*time.Second {
		t.Fatalf("retry-after %v, want about 5s (12/min)", wait)
	}
	if _, _, ok := l.Acquire("b"); !ok {
		t.Fatal("another key must have its own bucket")
	}
	*now = now.Add(5 * time.Second)
	if _, _, ok := l.Acquire("a"); !ok {
		t.Fatal("one token should refill after 5s")
	}
}

func TestInFlightCap(t *testing.T) {
	l := New(Rule{PerMinute: 600, Burst: 100, MaxInFlight: 2})
	fakeClock(l)
	r1, _, ok1 := l.Acquire("a")
	r2, _, ok2 := l.Acquire("a")
	if !ok1 || !ok2 {
		t.Fatal("two concurrent requests should be allowed")
	}
	if _, _, ok := l.Acquire("a"); ok {
		t.Fatal("third concurrent request should be rejected")
	}
	r1()
	r1() // releasing twice must not free a second slot
	if _, _, ok := l.Acquire("a"); !ok {
		t.Fatal("a slot should be free after release")
	}
	if _, _, ok := l.Acquire("a"); ok {
		t.Fatal("double release freed an extra slot")
	}
	r2()
}

func TestSweep(t *testing.T) {
	l := New(Rule{PerMinute: 12, Burst: 12, MaxInFlight: 2})
	now := fakeClock(l)
	release, _, _ := l.Acquire("busy")
	relIdle, _, _ := l.Acquire("idle")
	relIdle()
	*now = now.Add(time.Hour)
	l.Sweep(10 * time.Minute)
	if _, ok := l.buckets["idle"]; ok {
		t.Fatal("idle key should be swept")
	}
	if _, ok := l.buckets["busy"]; !ok {
		t.Fatal("key with a request in flight must be kept")
	}
	release()
}

func TestKeys(t *testing.T) {
	cases := []struct {
		name               string
		remote, xff, vid   string
		wantClient, wantPr string
	}{
		{"via Vercel and Caddy", "127.0.0.1:5000", "104.28.244.124, 18.162.228.45", "hkg1::abc", "104.28.244.124", "18.162.228.45"},
		{"direct to Caddy, forged XFF, no Vercel id", "127.0.0.1:5000", "1.2.3.4, 203.0.113.9", "", "203.0.113.9", "203.0.113.9"},
		{"direct to Caddy, forged Vercel id", "127.0.0.1:5000", "1.2.3.4, 203.0.113.9", "x", "1.2.3.4", "203.0.113.9"},
		{"not via Caddy: headers ignored", "198.51.100.7:4000", "1.2.3.4", "x", "198.51.100.7", "198.51.100.7"},
		{"loopback without XFF (local dev)", "127.0.0.1:5000", "", "", "127.0.0.1", "127.0.0.1"},
		{"garbage entries skipped", "127.0.0.1:5000", "not-an-ip, , 104.28.244.124, 18.162.228.45", "v", "104.28.244.124", "18.162.228.45"},
		{"IPv6 visitor keyed by /64", "127.0.0.1:5000", "2001:db8:1:2:aaaa::1, 18.162.228.45", "v", "2001:db8:1:2::/64", "18.162.228.45"},
		{"Vercel id but single hop", "127.0.0.1:5000", "18.162.228.45", "v", "18.162.228.45", "18.162.228.45"},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			r := httptest.NewRequest("POST", "/submit", nil)
			r.RemoteAddr = c.remote
			if c.xff != "" {
				r.Header.Set("X-Forwarded-For", c.xff)
			}
			if c.vid != "" {
				r.Header.Set("X-Vercel-Id", c.vid)
			}
			client, peer := Keys(r)
			if client != c.wantClient || peer != c.wantPr {
				t.Fatalf("got client=%s peer=%s, want client=%s peer=%s", client, peer, c.wantClient, c.wantPr)
			}
		})
	}
}
