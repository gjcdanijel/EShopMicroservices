# EShopMicroservices

A reference e-commerce backend implemented as a set of independently deployable .NET 10 microservices. The solution models the complete browse → cart → checkout → order lifecycle and demonstrates several architectural styles side by side (Vertical Slice, Clean Architecture + DDD, CQRS, gRPC, event-driven messaging).

The implementation is based on Mehmet Ozkaya's *EShopMicroservices* Udemy course, ported to .NET 10 and extended with Linux-friendly Docker configuration, HTTPS development certificates, and a feature flag for integration-event publication.

---

## Architecture

```
                  ┌──────────────────────────┐
                  │   YarpApiGateway :6004   │
                  │   (rate limited for      │
                  │    /ordering-service/*)  │
                  └────────────┬─────────────┘
                               │ HTTP
       ┌───────────────┬───────┴────────┬───────────────┐
       │               │                │               │
   Catalog.API     Basket.API       Ordering.API    Discount.gRPC
    (Marten /      (Marten /        (EF Core /      (EF Core /
     Postgres)      Postgres        SQL Server)      SQLite)
                   + Redis)
                       │                ▲
                       │ gRPC           │
                       └──► Discount.gRPC
                       │
                       └──► RabbitMQ (MassTransit) ──► Ordering.API
                              BasketCheckoutEvent       (consumer)
```

### Services

| Project | Role | Primary stack | Architecture |
|---|---|---|---|
| `Catalog.API` | Product catalog CRUD | Marten on PostgreSQL, Carter, MediatR | Vertical Slice + CQRS |
| `Basket.API` | Shopping cart; publishes checkout events | Marten + Redis, Carter, gRPC client, MassTransit | Repository + Decorator (cache-aside) |
| `Discount.Grpc` | Coupon lookup over gRPC | EF Core on SQLite | gRPC server |
| `Ordering.API` | Order lifecycle; consumes checkout events | EF Core on SQL Server, MassTransit | Clean Architecture + DDD + CQRS |
| `YarpApiGateway` | HTTP ingress; path-prefix routing | YARP | Reverse proxy, fixed-window rate limiting |
| `shopping-web` | React SPA client | Vite, React 19, TypeScript, Tailwind, TanStack Query | Nginx reverse proxy to gateway |

### Shared building blocks

| Project | Contents |
|---|---|
| `src/Common/Common` | `ICommand`/`IQuery` abstractions over MediatR, `ValidationBehavior`, `LoggingBehavior`, global exception handler, pagination types |
| `src/Common/Common.Messaging` | `IntegrationEvent` base, `BasketCheckoutEvent`, `AddMessageBroker()` MassTransit/RabbitMQ bootstrap |

### Communication

- **Synchronous (gRPC):** `Basket.API` calls `Discount.Grpc` during `StoreBasket` to apply coupons.
- **Asynchronous (RabbitMQ via MassTransit):** `Basket.API` publishes `BasketCheckoutEvent` on checkout; `Ordering.API` consumes it and creates an order.
- **Optional integration-event publication:** when the `OrderFullfilment` feature flag is enabled, `Ordering.API` publishes the resulting `OrderDto` to a fanout exchange after each order is created. Disabled by default.

---

## Prerequisites

- .NET 10 SDK (10.0.x)
- Docker Engine 25+ with the Compose v2 plugin
- `dotnet-ef` global tool, only if you want to regenerate EF Core migrations

Supported hosts: Linux (primary target), macOS, Windows with WSL2. The Docker configuration mounts certificates from `~/.aspnet/https`; on Windows+WSL2 the bind path must resolve inside WSL.

---

## Getting started

### 1. Generate the HTTPS development certificate

Each HTTP service exposes Kestrel on both `8080` (plain) and `8081` (TLS) inside the container. The compose file mounts `~/.aspnet/https` into every service at `/https`, and expects a PFX named `aspnetapp.pfx` protected by the password `password`.

```bash
mkdir -p ~/.aspnet/https
dotnet dev-certs https --clean
dotnet dev-certs https -ep ~/.aspnet/https/aspnetapp.pfx -p password
chmod 644 ~/.aspnet/https/aspnetapp.pfx
```

The `chmod` step is required because containers run as a non-root UID and the default `0600` permissions block the mount.

If you only need HTTP for local work, you can skip certificate generation and remove the `ASPNETCORE_Kestrel__Certificates__Default__*` environment variables from `src/docker-compose.override.yml`.

### 2. Bring the stack up

```bash
cd src
docker compose up -d
```

Compose builds five application images (`catalogapi`, `basketapi`, `discountgrpc`, `orderingapi`, `yarpapigateway`) and starts the backing services (`catalogdb`, `basketdb`, `distributedcache`, `orderdb`, `messagebroker`). SQL Server, PostgreSQL, Redis, and RabbitMQ containers are declared in `docker-compose.yml`; environment and port mappings live in `docker-compose.override.yml`.

Expect the first start to take 1–2 minutes while images build and SQL Server initialises. On subsequent starts everything is up within ~15 seconds.

### 3. Verify

```bash
docker compose ps
curl http://localhost:6004/catalog-service/products
```

### Published ports

| Endpoint | URL | Notes |
|---|---|---|
| Shopping Web (React) | `http://localhost:6005` | SPA client, proxies `/api/*` to the gateway |
| API Gateway (HTTP) | `http://localhost:6004` | Primary entry point for the backend |
| Catalog API | `http://localhost:6000`, `https://localhost:6060` | Direct, bypassing the gateway |
| Basket API | random (see `docker compose ps`), `https://localhost:6061` | HTTP port is intentionally random |
| Discount gRPC | `http://localhost:6002`, `https://localhost:6062` | gRPC only; no REST surface |
| Ordering API | `http://localhost:6003`, `https://localhost:6063` | |
| RabbitMQ management UI | `http://localhost:15672` | guest / guest |
| PostgreSQL (catalog) | `localhost:15432` | remapped from 5432 to avoid collisions |
| PostgreSQL (basket) | `localhost:5433` | |
| SQL Server (ordering) | `localhost:1433` | `sa / SwN12345678` |

### Gateway routing

YARP forwards path prefixes to the appropriate downstream cluster:

| Prefix | Cluster |
|---|---|
| `/catalog-service/*` | `catalog.api:8080` |
| `/basket-service/*` | `basket.api:8080` |
| `/ordering-service/*` | `ordering.api:8080` (rate-limited: 5 requests / 10 s per policy) |

---

## End-to-end smoke test

The following curl session exercises the full checkout flow through the gateway:

```bash
# 1. Browse catalog (seeded on first run)
curl http://localhost:6004/catalog-service/products

# 2. Store a basket (Basket.API calls Discount.gRPC synchronously)
curl -X POST http://localhost:6004/basket-service/basket \
  -H 'Content-Type: application/json' \
  -d '{"cart":{"userName":"swn","items":[
        {"quantity":2,"price":500,"productId":"5334c996-8457-4cf0-815c-ed2b77c4ff61","productName":"IPhone X","color":"Red"}]}}'

# 3. Checkout (publishes BasketCheckoutEvent to RabbitMQ)
curl -X POST http://localhost:6004/basket-service/basket/checkout \
  -H 'Content-Type: application/json' \
  -d '{"basketCheckoutDto":{
        "userName":"swn","customerId":"58c49479-ec65-4de2-86e7-033c546291aa","totalPrice":0,
        "firstName":"Test","lastName":"User","emailAddress":"t@u.com","addressLine":"Line 1",
        "country":"BA","state":"RS","zipCode":"78000",
        "cardName":"Test","cardNumber":"4111111111111111","expiration":"12/30","cvv":"123","paymentMethod":1}}'

# 4. Ordering has consumed the event and created the order
curl http://localhost:6004/ordering-service/orders/swn
```

---

## Configuration

Service settings are read from `appsettings.json` / `appsettings.Development.json` and overridden per-container through environment variables in `docker-compose.override.yml`.

### Notable settings

| Variable | Service | Purpose |
|---|---|---|
| `ConnectionStrings__DefaultConnection` | Catalog, Basket, Discount | Primary datastore connection |
| `ConnectionStrings__Database` | Ordering | SQL Server connection |
| `ConnectionStrings__Redis` | Basket | Distributed cache endpoint |
| `GrpcSettings__DiscountUrl` | Basket | Target address for the Discount gRPC client |
| `MessageBroker__{Host,UserName,Password}` | Basket, Ordering | RabbitMQ connection |
| `FeatureManagement__OrderFullfilment` | Ordering | Toggle integration-event publication (`true`/`false`) |
| `ASPNETCORE_Kestrel__Certificates__Default__Path` | all HTTP services | Path to the PFX inside the container |
| `ASPNETCORE_Kestrel__Certificates__Default__Password` | all HTTP services | PFX password |

### Feature flag: `OrderFullfilment`

When set to `true` on `ordering.api`, `OrderCreatedEventHandler` publishes the created `OrderDto` to the `Ordering.Application.Dtos:OrderDto` fanout exchange after every successful order creation. Useful for wiring downstream consumers (e.g. email notification, warehouse integration). Defaults to `false`.

---

## Development

### Build the whole solution

```bash
cd src
dotnet build eshop.sln
```

### Run a single service locally (without Docker)

Use `dotnet run` with the connection strings overridden to point at the containerised dependencies that are still running:

```bash
# e.g. Ordering.API against the dockerised SQL Server
docker compose up -d orderdb messagebroker
cd Services/Ordering/Ordering.API
dotnet run
```

### EF Core migrations

The `Ordering` and `Discount` schemas are applied at startup via `Database.MigrateAsync()`. Only regenerate when the model changes:

```bash
# Ordering
cd Services/Ordering/Ordering.Infrastructure
dotnet ef migrations add <Name> --startup-project ../Ordering.API --output-dir Data/Migrations

# Discount
cd Services/Discount.Grpc/GrpcService
dotnet ef migrations add <Name>
```

---

## Troubleshooting

**Compose fails to bind port 5432.**
A local PostgreSQL service is listening on `127.0.0.1:5432` and conflicts with `catalogdb`. The host-side port is already remapped to `15432` in `docker-compose.override.yml`; if you add a new Postgres service, apply the same treatment.

**API containers exit with `UnauthorizedAccessException: /https/aspnetapp.pfx`.**
The PFX permissions prevent the non-root container user from reading it. Fix on the host:

```bash
chmod 644 ~/.aspnet/https/aspnetapp.pfx
```

**`catalogdb` / `basketdb` restart loop with "unused mount/volume".**
The named volumes contain data from an older PostgreSQL major version. The images are pinned to `postgres:17`; if you upgrade, either `pg_upgrade` or discard the volumes:

```bash
docker compose down -v
```

**Discount.gRPC throws `PendingModelChangesWarning`.**
Suppressed in `Discount.Grpc`/`Program.cs` via `ConfigureWarnings`. Regenerate the migration if you intentionally changed the model.

**Order consumer isn't picking up checkout messages.**
Inspect the queue in the RabbitMQ UI (`http://localhost:15672`, `guest/guest`). The consumer queue is `basket-checkout-event-handler`; non-zero `Messages` indicates Ordering is not draining it (process crashed, broker credentials wrong, or MassTransit bus failed to start — check `docker compose logs ordering.api`).

---

## Repository layout

```
EShop/
├── ApiGateways/
│   └── YarpApiGateway/
├── Services/
│   ├── Catalog/Catalog.API/
│   ├── Basket/Basket.API/
│   ├── Discount.Grpc/GrpcService/
│   └── Ordering/
│       ├── Ordering.API/
│       ├── Ordering.Application/
│       ├── Ordering.Domain/
│       └── Ordering.Infrastructure/
├── WebApps/
│   └── shopping-web/            # React SPA — see WebApps/shopping-web/README.md
└── src/
    ├── Common/
    │   ├── Common/              # CQRS, behaviors, pagination, exceptions
    │   └── Common.Messaging/    # MassTransit + integration events
    ├── docker-compose.yml
    ├── docker-compose.override.yml
    └── eshop.sln
```

---

## License

MIT. See [LICENSE](LICENSE).
