# Redux Toolkit Counter Example

A modern, type-safe implementation of a counter application using React, Redux Toolkit, and TypeScript.

## Features

- **Global State Management**: Powered by Redux Toolkit's `configureStore`.
- **Slice Architecture**: Modular logic using `createSlice`.
- **Type Safety**: Fully typed `RootState` and `AppDispatch` with custom hooks (`useAppSelector`, `useAppDispatch`).
- **Responsive UI**: Styled with Tailwind CSS.

## Core Concepts Demonstrated

### 1. Store Configuration
The store is created in `store/store.ts` using `configureStore`. This automatically sets up the Redux DevTools extension and thunk middleware.

### 2. Slices
State logic is encapsulated in `store/counterSlice.ts`. We define:
- **State Interface**: `interface CounterState { value: number }`
- **Actions**: `increment`, `decrement`, `reset`, `incrementByAmount`.
- **Reducers**: Functions that handle state updates (using Immer for immutable updates).

### 3. Custom Hooks
To avoid repeating types, we create pre-typed versions of the standard Redux hooks in `store/hooks.ts`:
```typescript
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### 4. Component Usage
In `components/Counter.tsx`, we connect the UI to the store:
- **Reading Data**: `const count = useAppSelector(state => state.counter.value)`
- **Dispatching Actions**: `dispatch(incrementByAmount(5))`

## Getting Started

1. Install dependencies (if running locally):
   ```bash
   npm install @reduxjs/toolkit react-redux lucide-react
   ```

2. Run the development server.

## Project Structure

```
/
├── components/
│   └── Counter.tsx    # Main UI component
├── store/
│   ├── counterSlice.ts # Slice definition
│   ├── hooks.ts        # Typed hooks
│   └── store.ts        # Store configuration
├── App.tsx             # Root component
└── index.tsx           # Entry point
```