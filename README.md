# Advanced React Counter Lab

## Overview

A modular React counter application.

## Features

* Core Counter Operations: Increment, decrement, and instant reset.
* Custom Step Values**: Dynamically change the increment/decrement step amount.
* History Tracking**: Keeps a visual, scrollable log of all previous count states.
* Persistent Auto-Save**: Automatically saves state to `localStorage` using a debounced effect to prevent race conditions.
* Keyboard Accessibility**: Bindings for `ArrowUp` (increment) and `ArrowDown` (decrement) for seamless user interaction.

## Architecture & Custom Hooks

The application was refactored to use Custom Hooks.  By extracting the business logic into dedicated hooks, the UI components remain purely presentational, while the hooks handle the heavy lifting.

### Key Architectural Divisions:
1. **`useCounterData` Hook**: Manages the `count` state, `history` array, and the debounced `localStorage` auto-save logic.
2. **`useKeyboardControls` Hook**: Isolates the `useEffect` responsible for attaching and cleaning up global keyboard event listeners.
3. **Modular Components**: The UI is split into `AdvancedCounter` (Container), `CounterControls` (Buttons/Inputs), and `CounterHistory` (List view), each with their own isolated CSS files.
4. **Strict Typing**: All component props and state are heavily typed using TypeScript interfaces housed in a dedicated `types` directory.

### Getting Started
1. Clone the repository
2. Move into the folder
3. Install dependecies (npm install)
4. Run the program (npm run dev)