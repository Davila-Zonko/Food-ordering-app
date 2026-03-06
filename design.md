# Food Ordering App - Design Document

## Overview

A mobile food ordering application that allows users to browse restaurants, explore menus, manage a shopping cart, track orders, and manage their profile. The app follows iOS Human Interface Guidelines with a focus on mobile portrait orientation (9:16) and one-handed usage.

---

## Screen List

1. **Login Screen** — User authentication entry point
2. **Restaurant List Screen** — Browse available restaurants with search and filtering
3. **Menu Screen** — View restaurant menu items with details and customization
4. **Cart Screen** — Review selected items, modify quantities, and proceed to checkout
5. **Order Tracking Screen** — Monitor order status in real-time
6. **Profile Screen** — User account management and order history

---

## Primary Content and Functionality

### 1. Login Screen
- **Content**: Email/password input fields, login button, sign-up link
- **Functionality**: 
  - User authentication with email and password
  - OAuth integration (optional social login)
  - Session persistence
  - Error handling for invalid credentials

### 2. Restaurant List Screen
- **Content**: 
  - Search bar at top
  - Restaurant cards displaying: name, cuisine type, rating, delivery time, delivery fee
  - Filter options (cuisine, rating, delivery time)
- **Functionality**:
  - Search restaurants by name or cuisine
  - Filter by rating, delivery time, or cuisine type
  - Tap to navigate to Menu screen
  - Pull-to-refresh to update list

### 3. Menu Screen
- **Content**:
  - Restaurant header (name, rating, delivery info)
  - Menu items in categories (appetizers, mains, desserts, drinks)
  - Item cards showing: name, description, price, image
  - Item detail modal/sheet with customization options
- **Functionality**:
  - Tap item to view details
  - Add items to cart with quantity selection
  - Customize items (size, toppings, special instructions)
  - View item ratings/reviews
  - Add/remove items from cart

### 4. Cart Screen
- **Content**:
  - List of selected items with quantity controls
  - Item subtotal and individual prices
  - Order summary: subtotal, delivery fee, taxes, total
  - Promo code input field
  - Checkout button
- **Functionality**:
  - Increase/decrease item quantities
  - Remove items from cart
  - Apply promo codes
  - Proceed to checkout
  - View order summary

### 5. Order Tracking Screen
- **Content**:
  - Order status timeline (confirmed → preparing → on the way → delivered)
  - Estimated delivery time
  - Driver information (name, rating, vehicle)
  - Live map showing delivery location
  - Order details (items, total, delivery address)
- **Functionality**:
  - Real-time order status updates
  - Contact driver/restaurant
  - View order details
  - Rate order after delivery

### 6. Profile Screen
- **Content**:
  - User information (name, email, phone)
  - Saved addresses
  - Payment methods
  - Order history
  - Settings (notifications, preferences)
  - Logout button
- **Functionality**:
  - Edit profile information
  - Add/remove addresses
  - Add/remove payment methods
  - View past orders
  - Reorder from history
  - Manage app settings

---

## Key User Flows

### Flow 1: Browse and Order
1. User logs in → Restaurant List
2. User searches/filters restaurants → selects restaurant
3. Restaurant List → Menu Screen
4. User browses menu → taps item → views details
5. User adds item to cart (with customizations)
6. User continues shopping or proceeds to Cart
7. Cart Screen → reviews items → applies promo code
8. User taps Checkout → Order Tracking begins
9. Order Tracking Screen → monitors delivery

### Flow 2: View Order History
1. User navigates to Profile Screen
2. User taps "Order History"
3. User views past orders with details
4. User can reorder or view receipt

### Flow 3: Manage Profile
1. User navigates to Profile Screen
2. User edits information (name, email, phone)
3. User manages addresses and payment methods
4. User adjusts app settings (notifications, preferences)

---

## Color Choices

| Element | Color | Usage |
|---------|-------|-------|
| Primary | #FF6B35 | Buttons, highlights, accent elements |
| Secondary | #F7931E | Call-to-action, secondary buttons |
| Background | #FFFFFF (light), #151718 (dark) | Screen backgrounds |
| Surface | #F5F5F5 (light), #1E2022 (dark) | Cards, elevated surfaces |
| Foreground | #11181C (light), #ECEDEE (dark) | Primary text |
| Muted | #687076 (light), #9BA1A6 (dark) | Secondary text, hints |
| Success | #22C55E | Order confirmed, positive states |
| Warning | #F59E0B | Alerts, warnings |
| Error | #EF4444 | Errors, cancellations |
| Border | #E5E7EB (light), #334155 (dark) | Dividers, borders |

---

## Navigation Structure

```
Root (Tabs)
├── Home (Restaurant List)
├── Cart
├── Orders (Order Tracking)
└── Profile

Modals/Sheets:
├── Login (if not authenticated)
├── Menu Item Detail (from Restaurant List)
├── Checkout (from Cart)
└── Order Details (from Order Tracking)
```

---

## Interaction Patterns

- **Primary Actions**: Scale + haptic feedback (buttons)
- **List Items**: Opacity feedback on tap
- **Swipe Actions**: Remove items from cart with swipe
- **Pull-to-Refresh**: Update restaurant list
- **Loading States**: Skeleton screens for menu items
- **Empty States**: Helpful messages when cart is empty or no restaurants found
