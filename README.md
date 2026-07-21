# React Investment Calculator

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)]()
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)]()
[![CSS Modules](https://img.shields.io/badge/CSS_Modules-000000?style=for-the-badge&logo=cssmodules&logoColor=white)]()
[![Optimization](<https://img.shields.io/badge/Optimization-O(1)_Complexity-blue?style=for-the-badge>)]()

A modern, highly optimized Investment Calculator built with React. It dynamically calculates yearly investment growth, total interest, and invested capital based on user inputs, ensuring real-time UI updates and strict data validation.

## Live Preview

[View the live application here](https://vlad-investments-calculator.netlify.app)
![Demo](./demo/demo.gif)

## Key Features

- **Real-time Calculations:** Instantly computes compounding interest and annual investment growth.
- **Input Validation:** Prevents negative inputs and invalid investment durations with immediate user feedback.
- **Controlled Components:** Implements strict two-way data binding for robust state management.
- **Algorithmic Optimization:** Calculates historical data with $O(1)$ time complexity inside the render loop, eliminating performance bottlenecks.

## Technical Stack

- **Framework:** React 18+ (Hooks, Functional Components, JSX).
- **Build Tool:** Vite (optimized for lightning-fast Hot Module Replacement).
- **Styling:** CSS Modules (ensures completely scoped, collision-free styles).

## Architectural Overview

The application is built with a strict focus on commercial development standards and performance optimization:

- **Performance Optimization (Big O):** The initial calculation method utilizing nested array iterations (yielding quadratic $O(n^2)$ complexity) was refactored. The application now uses mathematical derivations to calculate total interest and invested capital in $O(1)$ time complexity, ensuring flawless rendering performance regardless of the investment duration.
- **Single Source of Truth:** Form inputs are fully controlled components. The central `App` state acts as the single source of truth, guaranteeing strict synchronization between the UI and the underlying data.
- **Prop Forwarding:** UI wrappers (like the `Section` component) utilize the rest/spread operators (`...props`) to dynamically accept and apply standard HTML attributes, maximizing component reusability.
- **Semantic HTML:** Strict adherence to HTML specifications (avoiding nested block-level elements) to ensure cross-browser compatibility and accessibility.

## Learning Outcomes

- Identifying and resolving React rendering performance issues using algorithmic optimization.
- Mastering Prop Forwarding for flexible component architecture.
- Implementing strict input validation and Two-Way Binding.
- Writing semantic, accessible, and scalable JSX markup.
