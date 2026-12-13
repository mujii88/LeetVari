#!/usr/bin/env bash
# Start (or recreate) the sandbox workers the Go backend execs into.
#
# Each worker gets its own RAM-backed tmpfs at /sandbox; the engine puts every
# job in a private /sandbox/<job_id> directory and deletes it afterwards. Nothing
# from the host is mounted. Workers have no network and hard resource limits.
# --init runs a reaper as PID 1: processes killed by `timeout -s KILL` are
# re-parented to it, and `sleep infinity` would leave them as zombies that
# use up the --pids-limit.
#
# Usage: backend/scripts/start-workers.sh [count]   (default 3, matching main.go)
set -euo pipefail

COUNT="${1:-3}"
IMAGE="${IMAGE:-leetvari-sandbox}"

for i in $(seq 1 "$COUNT"); do
	name="leetvari-worker-$i"
	docker rm -f "$name" >/dev/null 2>&1 || true
	docker run -d --name "$name" \
		--restart unless-stopped \
		--init \
		--network none \
		--memory=256m --memory-swap=256m \
		--cpus=1.0 \
		--pids-limit=64 \
		--cap-drop ALL \
		--security-opt no-new-privileges \
		--tmpfs /sandbox:rw,noexec,nosuid,size=256m,mode=1777 \
		"$IMAGE" sleep infinity >/dev/null
	echo "started $name"
done
