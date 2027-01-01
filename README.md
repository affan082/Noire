# NOIRE — Premium Minimalist Clothing Storefront (Frontend MVP)

A frontend-only React + TypeScript + Vite e-commerce application for **NOIRE**, styled in a monochrome concrete editorial aesthetic with React-Bootstrap, Bootstrap 5, React Router, Context API, Axios, and plain component-scoped CSS files.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Run TypeScript project build (`tsc -b`) and Vite production bundle
- `npm run lint` — Run linter
- `npm run preview` — Preview production bundle locally

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=
VITE_USE_MOCK_DATA=true
```

No secrets, API keys, or real credentials belong in frontend code.

## Architecture Overview

- `src/config/` — Centralized brand, site, navigation, department, category, and product configuration.
- `src/interfaces/` — TypeScript contracts for products, variants, categories, departments, users, addresses, cart, orders, reviews, coupons, filters, and API responses.
- `src/data/mock/` — Realistic local mock catalog, categories, orders, reviews, coupons, lookbook, and safe user views (no passwords stored).
- `src/services/` — Isolated Axios client (`apiClient.ts`) and mock service modules ready to be swapped for backend APIs.
- `src/reducers/` — React Context providers (`AuthProvider`, `CartProvider`, `WishlistProvider`, `UserProvider`, `GlobalConfigProvider`, `ProtectedRoute`).
- `src/components/` — Reusable UI components, each paired with its own CSS file.
- `src/pages/` — Storefront pages (Home with 14 sections, Men, Women, generic CategoryListing for `/accessories` + `/shop/...` + collections, ProductDetails, Search, Cart, Wishlist, Mock Checkout, Auth, Account Dashboard, Info & Policy pages, 404).
- `src/admin/` — Clearly labeled mock Admin Dashboard UI (`/admin/*`).
- `src/global/` — Foundational tokens (`variables.css`), reset, typography, and minimal base rules only.

## Pending Backend Integration Contracts

All modules below currently run against local mock adapters and return typed shapes:

| Service | File | Status |
|---|---|---|
| Products | `src/services/productService.ts` | `[PENDING]` |
| Categories | `src/services/categoryService.ts` | `[PENDING]` |
| Cart | `src/services/cartService.ts` | `[PENDING]` |
| Wishlist | `src/services/wishlistService.ts` | `[PENDING]` |
| Auth | `src/services/authService.ts` | `[PENDING]` |
| Users & Addresses | `src/services/userService.ts` | `[PENDING]` |
| Orders | `src/services/orderService.ts` | `[PENDING]` |
| Reviews | `src/services/reviewService.ts` | `[PENDING]` |
| Coupons | `src/services/couponService.ts` | `[PENDING]` |
| Newsletter | `src/services/newsletterService.ts` | `[PENDING]` |

### Field Mapping Notes
- Backend `_id` maps to frontend `id`.
- Requirements field `Main Image` is normalized to `mainImage`.
- Passwords are **never** stored in mock data or browser storage.
