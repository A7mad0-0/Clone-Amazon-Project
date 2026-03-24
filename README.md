# Amazon Clone

A front-end Amazon-inspired shopping experience built with HTML, CSS, and vanilla JavaScript.

This project recreates a small e-commerce flow with a product catalog, cart, checkout, orders page, and package tracking view. It focuses on modular JavaScript, object-oriented design, async data loading, and browser storage.

## Overview

This app lets users:

- Browse a product grid
- Search products by keyword
- Add items to the cart
- Update quantities and delivery options at checkout
- Place orders through a backend API
- View previous orders
- Track package progress

## Features

- Responsive multi-page UI
- Reusable shared header and page-specific layouts
- Product data loaded from a backend API
- Cart and order persistence using `localStorage`
- Object-oriented product models for different product types
- Dynamic checkout totals with shipping and tax calculation
- "Buy it again" flow from the orders page
- Unit and UI-related tests with Jasmine

## Built With

- HTML5
- CSS3
- JavaScript (ES Modules)
- `fetch` / `XMLHttpRequest`
- `localStorage`
- Jasmine 
- Day.js

## Project Structure

```text
javascript-amazon-project/
|-- amazon.html
|-- checkout.html
|-- orders.html
|-- tracking.html
|-- scripts/
|-- checkout/
|-- data/
|-- styles/
|-- images/
|-- backend/
`-- tests/
```

## Pages

### `amazon.html`
The home page displays products, supports search, and allows users to add items to the cart.

### `checkout.html`
The checkout page shows the cart summary, delivery options, item updates, and payment totals.

### `orders.html`
The orders page lists previously placed orders and supports buying items again.

### `tracking.html`
The tracking page shows the shipping progress for a selected order item.

## How To Run

Because this project uses JavaScript modules, it is best run with a local server.

1. Clone the repository
2. Open the project folder in VS Code
3. Start a local server such as the `Live Server` extension
4. Open `amazon.html`

You can also use any simple static server you prefer.

## Testing

This project includes Jasmine tests for core functionality such as:

- money formatting
- cart behavior
- product logic
- checkout rendering

To run the tests, open:

```text
tests/SpecRunner.html
```

There is also a separate no-framework test example inside:

```text
tests/test-without-framwork/test.html
```

## Learning Focus

This project was a great exercise in:

- DOM manipulation
- modular JavaScript architecture
- OOP with classes and inheritance
- asynchronous programming with Promises and `async/await`
- browser storage
- frontend testing basics

## Why This Project Matters

This repository shows practical front-end skills beyond static layouts. It demonstrates how I build an interactive shopping flow, organize code into modules, work with remote data, and test important logic in a real browser-based project.

## Disclaimer

This project is for educational and portfolio purposes only.
