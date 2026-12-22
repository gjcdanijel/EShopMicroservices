# shopping-web

React frontend za ECommerceMicroservices. Pokriva browse proizvoda, cart, checkout i pregled narudžbi kroz YARP API gateway.

## Stack

- React 19 + TypeScript (strict)
- Vite 8, Tailwind CSS v4
- React Router v7, TanStack Query, Axios
- React Hook Form + Zod
- Lucide React

## Lokalni razvoj

Backend mora biti podignut na `http://localhost:6004` (YARP gateway). Iz root-a repo-a:

```bash
cd src
docker compose up -d
```

Zatim frontend:

```bash
cd WebApps/shopping-web
npm install
npm run dev
```

Vite dev server: `http://localhost:5173`. Pozive na `/api/*` proxy-ja ka gateway-u — nema CORS podešavanja.

## Produkcijski build (Docker)

Dio je `docker compose` stacka pod imenom `shopping.web`. Image je multi-stage: node:22-alpine builda, nginx:alpine servira i proxy-ja `/api/*` ka `yarpapigateway:8080`.

```bash
cd src
docker compose up -d shopping.web
```

Otvara se na `http://localhost:6005`.

## Struktura

```
src/
├── api/              klijentski wrapperi (axios)
├── components/
│   ├── cart/
│   ├── layout/       Navbar, Sidebar, Footer, AppLayout
│   ├── product/
│   └── ui/           generičke komponente (Spinner)
├── hooks/            useProducts, useBasket, useOrders, useAddToCart
├── lib/              user konstante, format helperi, basket operacije
├── pages/            jedna komponenta po ruti
├── types/            TS tipovi za Product, Basket, Order
├── App.tsx           router + QueryClient provider
└── main.tsx
```

## Skripte

| Komanda | Šta radi |
|---|---|
| `npm run dev` | Vite dev sa HMR |
| `npm run build` | TypeScript check + produkcijski build u `dist/` |
| `npm run preview` | Lokalno serviranje `dist/` |
| `npm run lint` | ESLint |

## Napomene

- User je hardkodovan na `swn` / customer `58c49479-ec65-4de2-86e7-033c546291aa` u `src/lib/user.ts`. Auth nije implementiran.
- Slike proizvoda se očekuju u `/images/products/<imageFile>` — ako ih nema, `onError` sakriva `<img>`.
- Checkout POST ide kroz `/api/basket-service/basket/checkout` koji publishuje `BasketCheckoutEvent` na RabbitMQ; Ordering servis konzumira i kreira order asinhrono.
