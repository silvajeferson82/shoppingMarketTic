# Shopping Market Tic - Frontend Documentation

Shopping Market Tic is an e-commerce web application built with React, TypeScript, and Vite. This documentation focuses on the frontend aspects of the application.

## Project Overview

The frontend is a responsive e-commerce platform that allows users to:
- Browse products organized by categories
- Filter and sort products by price
- Add items to a shopping cart
- Manage cart quantities
- Authenticate with login/signup functionality
- View cart total and itemized pricing

## Technology Stack

- **React 18** with TypeScript
- **Vite** as the build tool
- **Tailwind CSS** for styling
- **React Router v7** for navigation
- **TanStack Query (React Query)** for data fetching and state management
- **Axios** for HTTP requests
- **Lodash** for utility functions

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/         # React contexts (shopping cart)
│   │   ├── interfaces/       # TypeScript interfaces
│   │   ├── services/        # API service layer
│   │   └── view/            # Page components
│   ├── styles/              # Global CSS styles
│   ├── http-common.ts       # Axios configuration
│   ├── main.tsx             # Application entry point
│   └── App.tsx              # Main application component
├── public/                  # Static assets
└── package.json             # Dependencies and scripts
```

## Key Features Implementation

### 1. Product Catalog (`src/app/view/Home.tsx`)

The home page displays all products in a responsive grid layout. Users can:
- Sort products by price (ascending/descending)
- View product cards with images, names, and prices
- Add products to their shopping cart

Products are fetched using TanStack Query with caching and automatic refetching capabilities:

```typescript
const { data: products, error, isLoading } = useQuery({
  queryKey: ['query-products', typeFilter],
  queryFn: async () => {
    return await productService.findAll(typeFilter)
  }
})
```

### 2. Shopping Cart (`src/app/view/ShoppingCart.tsx`)

The shopping cart feature allows users to:
- View all items in their cart
- Increase/decrease item quantities
- Remove items completely
- See the cart total amount

Implemented using React Context API for global state management:

```typescript
export interface ShoppingCartListContextData {
  items: ListItem[];
  totalSumAmount: number;
  totalQtd: number;
  addProduct: (id: number, name: string, price: number) => void;
  onRemove: (id: number) => void;
  onDecrease: (id: number, price: number) => void;
}
```

### 3. Authentication (`src/app/view/Login.tsx`, `src/app/view/SignUp.tsx`)

The authentication system includes:
- Login form with email/password validation
- Signup functionality
- JWT token storage in localStorage
- Protected routes (shopping cart requires authentication)

Authentication service handles API communication and localStorage persistence:

```typescript
const authService = {
  async authenticate(data: Login) {
    const response = await http.post<ReturnDataLogin>("/login", data)
    return response.data;  
  },
  
  setLoggedUser(data: ReturnDataLogin) {
    const parseData = JSON.stringify(data)
    localStorage.setItem("loggedUser", parseData)
  },
}
```

### 4. Responsive Design

The application is fully responsive using Tailwind CSS classes:
- Mobile-first approach
- Grid layouts that adapt to screen sizes
- Flexible spacing and sizing units

## Available Scripts

In the project directory, you can run:

### `npm run dev`
Starts the development server with hot reloading.

### `npm run build`
Builds the app for production to the `dist` folder.

### `npm run lint`
Runs the ESLint linter to check for code issues.

### `npm run preview`
Locally previews the production build.

### `npm run db`
Starts the json-server for mock API data.

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Start the mock API server (in a separate terminal):
   ```bash
   npm run db
   ```

4. Access the application at `http://localhost:5173`

## API Integration

The frontend connects to a JSON Server backend running on `http://localhost:3001`. It supports:
- Product listing (`GET /products`)
- User authentication (`POST /login`)
- User registration (`POST /register`)

Axios interceptors are configured in `src/http-common.ts`:
```typescript
export default axios.create({
  baseURL: 'http://localhost:3001/',
  headers: {
    'Content-Type': 'application/json',
  },
})
```

## Component Architecture

The application follows a component-based architecture with reusable UI elements:

- `Card.tsx` - Product display component
- `Button.tsx` - Reusable button with variants
- `Input.tsx` - Styled form inputs
- `Header.tsx` - Navigation header with cart indicator
- `Layout.tsx` - Main layout wrapper with header

Components use Tailwind Variants for consistent styling:
```typescript
const buttonVariants = tv({
  base: "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
})
```

## State Management

State is managed using:
- React Context API for global shopping cart state
- TanStack Query for server state and caching
- Local component state for UI interactions

## Styling

Styling is implemented with:
- Tailwind CSS utility classes
- Tailwind Variants for component variants
- Tailwind Merge for combining classes safely

Global styles are defined in `src/styles/index.css` with Tailwind directives:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Routing

Routing is managed with React Router v7:
```typescript
const route = createBrowserRouter([
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/register",
    element: <SignUp/>
  },
  {
    element: <Layout/>,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/shopping-cart",
        element: <ShoppingCart/>
      }
    ]
  }
])
```

## Folder Structure Details

### Components (`src/app/components/`)
Reusable UI building blocks that can be composed together to create pages.

### Services (`src/app/services/`)
API service layer abstracting HTTP calls and business logic from components:
- `product.service.ts` - Product data operations
- `auth.service.ts` - Authentication and user management

### Views (`src/app/view/`)
Page-level components corresponding to different routes:
- `Home.tsx` - Product listing page
- `Login.tsx` - User authentication page
- `SignUp.tsx` - User registration page
- `ShoppingCart.tsx` - Cart management page

### Contexts (`src/app/contexts/`)
Global state management with React Context:
- `shoppingCart.tsx` - Shopping cart state and operations

### Interfaces (`src/app/interfaces/`)
TypeScript type definitions for data structures:
- `Products.ts` - Product and related type definitions

## Quality Assurance

The project includes:
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- React Hooks Rules enforcement