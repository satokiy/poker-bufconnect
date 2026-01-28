
.PHONY: run
run:
	go run ./backend/cmd/server/main.go

# Database commands
.PHONY: db-up
db-up:
	docker compose up -d postgres

.PHONY: db-down
db-down:
	docker compose down

.PHONY: db-logs
db-logs:
	docker compose logs -f postgres

.PHONY: psql
db-shell:
	docker compose exec postgres psql -U postgres -d poker_connectrpc

.PHONY: db-reset
db-reset:
	docker compose down -v
	docker compose up -d postgres
