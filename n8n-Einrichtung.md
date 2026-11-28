```bash
oliverjung@Mac dev % curl -fsSL https://get.n8n.io | sh
✔ Docker found (29.7.2)
✔ Docker Compose found (5.4.0)
✔ Created ./n8n/compose.yml
✔ Created ./n8n/searxng-settings.yml
✔ Created ./n8n/.env (unique secrets generated)
Pulling images (this can take a few minutes on first run)...
[+] pull 67/67
 ✔ Image ghcr.io/searxng/searxng:latest                       Pulled       15.8s
 ✔ Image ghcr.io/n8n-io/n8n-sandbox-service-runner-dind:1.8.1 Pulled       30.0s
 ✔ Image ghcr.io/n8n-io/n8n-sandbox-service-api:1.8.1         Pulled       24.0s
 ✔ Image docker.io/n8nio/n8n:2.49.8                           Pulled       54.8s
 ✔ Image ghcr.io/n8n-io/runners:2.49.8                        Pulled       29.8s
✔ Started n8n 2.49.8 and sandbox services
Waiting for n8n to become ready (first boot pulls images and runs migrations) ... ✓

n8n is running at: http://localhost:5678
Data stored in:    ./n8n (Docker volume: n8n-data)
Config files:      ./n8n/compose.yml, ./n8n/.env

To stop:  docker compose -f ./n8n/compose.yml down
To start: docker compose -f ./n8n/compose.yml up -d
More everyday commands: https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup#everyday-commands

Security notes:
  - Only port 5678 (n8n) should ever be reachable from the internet.
  - The sandbox runner is privileged Docker-in-Docker — never publish its ports.

This setup is meant to try n8n locally. For production (TLS, Postgres, queue
mode) see https://docs.n8n.io/hosting/

get-n8n.sh v1.4.0 — source: https://github.com/n8n-io/n8n/blob/master/docker/get-n8n.sh

➜  All set! Open http://localhost:5678 in your browser to get started.
oliverjung@Mac dev %
```
