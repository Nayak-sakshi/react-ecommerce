# React E-commerce

## Project Description
This is a React-based e-commerce application featuring user authentication, product browsing, a shopping cart, and checkout functionalities. The app provides a simple yet functional demo of an e-commerce platform built with modern React practices and routing.

## Features
- User registration and login
- Protected routes for authenticated users
- Dashboard displaying products
- Shopping cart functionality
- Checkout page for order processing
- Responsive navigation bar

## Tech Stack
- React 19.2
- React Router DOM 7.9.6
- TailwindCSS for styling
- Create React App tooling

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Nayak-sakshi/react-ecommerce.git
   cd react-ecommerce
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The app will be accessible at `http://localhost:3000`.

## Usage

- Open the app in a browser at `http://localhost:3000`.
- Register a new account or login if you have one.
- Access the dashboard to browse products.
- Add products to your cart.
- Proceed to checkout to complete your purchase.

## Folder Structure

```
src/
  components/         # Reusable components such as NavBar, ProtectedRoute
  data/               # Product data (mock)
  pages/              # Pages for different routes (Login, Register, Dashboard, Cart, Checkout)
  App.js              # Main application component with routing setup
  index.js            # Application entry point
  styles.css          # Global styles
public/               # Static assets and index.html
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs tests
- `npm eject` - Ejects from Create React App setup

## License
This project is open source and available under the MIT License.
