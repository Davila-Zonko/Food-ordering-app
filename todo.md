# Food Ordering App - TODO

## Project Phases

### Phase 1: Project Setup & Branding
- [x] Generate custom app logo and update app.config.ts
- [x] Configure theme colors and branding

### Phase 2: Login Screen Implementation
- [x] Create Login screen UI with email/password inputs
- [x] Implement authentication logic with Manus OAuth
- [x] Add session persistence with SecureStore
- [x] Handle login errors and validation
- [ ] Create Sign-up flow (optional)

### Phase 3: Restaurant List Screen Implementation
- [x] Create Restaurant List screen UI
- [x] Design restaurant card component
- [x] Implement search functionality
- [x] Add filtering by cuisine, rating, delivery time
- [x] Implement pull-to-refresh
- [ ] Add navigation to Menu screen
- [x] Create mock restaurant data or API integration

### Phase 4: Menu Screen Implementation
- [ ] Create Menu screen UI with restaurant header
- [ ] Design menu item card component
- [ ] Implement category-based menu organization
- [ ] Create item detail modal/sheet
- [ ] Add item customization options (size, toppings, instructions)
- [ ] Implement add-to-cart functionality
- [ ] Manage cart state (Context or Zustand)
- [ ] Display item ratings/reviews

### Phase 5: Cart Screen Implementation
- [x] Create Cart screen UI
- [x] Display cart items with quantity controls
- [x] Implement increase/decrease quantity
- [x] Add remove item functionality
- [x] Calculate and display order summary (subtotal, fees, taxes, total)
- [x] Add promo code input and validation
- [x] Implement checkout button
- [x] Handle empty cart state

### Phase 6: Order Tracking Screen Implementation
- [x] Create Order Tracking screen UI
- [x] Design order status timeline component
- [x] Display driver/restaurant information
- [ ] Integrate map for delivery tracking (optional)
- [ ] Implement real-time status updates
- [x] Add contact driver/restaurant functionality
- [x] Create order details view
- [x] Add rating/review functionality after delivery

### Phase 7: Profile Screen Implementation
- [x] Create Profile screen UI
- [x] Display user information (name, email, phone)
- [ ] Implement edit profile functionality
- [x] Create saved addresses management
- [x] Implement payment methods management
- [ ] Display order history
- [ ] Add reorder from history functionality
- [x] Create app settings/preferences section
- [x] Implement logout functionality

### Phase 8: Integration & Testing
- [ ] Set up database schema for restaurants, menus, orders, users
- [ ] Create tRPC API endpoints for all features
- [ ] Integrate backend with frontend screens
- [ ] Test all user flows end-to-end
- [ ] Handle error states and loading states
- [ ] Optimize performance and loading times
- [ ] Test on iOS and Android
- [ ] Create checkpoint and prepare for delivery

---

## Notes
- Using Expo Router for navigation
- Using NativeWind (Tailwind CSS) for styling
- Using React Context or Zustand for state management
- Using tRPC for backend API communication
- Using AsyncStorage for local data persistence (cart, preferences)
- Using SecureStore for sensitive data (auth tokens)
