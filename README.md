# Redux Product Management Application

A professional React application integrated with Redux Toolkit for state management, featuring user authentication and product CRUD operations using the DummyJSON API.

## 🚀 Features

- **Authentication**: Secure login/register flow using JWT tokens stored in localStorage.
- **State Management**: Redux Toolkit for global state (Auth & Products).
- **Product List**: Dynamic table fetching data from DummyJSON.
- **CRUD Operations**: Dedicated page to Create, Read, Update, and Delete products with optimistic UI updates.
- **Clean UI**: Minimalist, professional design using vanilla CSS with a custom design system.
- **Protected Routes**: Navigation guards ensuring only authenticated users can access management features.

## 🛠️ Implementation Choices

### 1. Vite + TypeScript
Chosen for fast development cycles and type safety, which is crucial for maintaining data integrity between the API and the UI components.

### 2. Redux Toolkit (RTK)
The industry standard for state management in React. I used `createAsyncThunk` for handling asynchronous API calls and `createSlice` for organized, modular reducer logic. This ensures a "single source of truth" for the application state.

### 3. Axios for API Calls
Implemented a centralized Axios client with request interceptors to automatically attach the JWT token to outgoing requests, simplifying API interaction across the app.

### 4. Vanilla CSS Design System
Instead of a heavy UI library, I used Vanilla CSS with CSS Variables. This keeps the bundle size small while allowing for a custom, "simple and plane" yet premium-feeling UI that is fully responsive.

## 🧠 Challenges Faced

- **Mock API Persistence**: DummyJSON's CRUD operations are simulated (the API returns the modified object but doesn't persist it in their database). I handled this by ensuring the Redux state is updated locally after a "successful" API call so the UI reflects the changes.
- **Token Management**: Ensuring the app remains authenticated on page refresh by initializing the Redux state from `localStorage`.

## 📈 Potential Improvements

- **Pagination & Search**: Adding server-side pagination and search functionality for the product list.
- **Form Validation**: Implementing `React Hook Form` or `Zod` for more robust client-side validation.
- **Toast Notifications**: Adding a notification system (like `react-hot-toast`) for better user feedback on CRUD actions.

## 🏃 How to Run

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Login using the demo credentials provided on the login page.
