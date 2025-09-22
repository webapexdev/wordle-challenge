# 🎯 Wordle Game Challenge

A frontend challenge to build the classic **Wordle** game from scratch.
The goal is to create a clean, maintainable, and scalable implementation while showcasing strong TypeScript and React best practices.

---

## 🏗️ Requirements

### 🔹 Core

* Implement the **Wordle** gameplay experience.

### 🔹 Styling

* Use **Tailwind CSS** for all styling.
* Maintain a consistent and responsive UI.

### 🔹 TypeScript

* Use **strict TypeScript** throughout the project.
* **Do not** use:

  * `any` type
  * Type assertions such as `as`

### 🔹 Code Quality

* Follow a **clean folder & file structure**.
* Use **clear, descriptive names** for:

  * Components
  * Hooks
  * Variables
* Ensure **great separation of concerns**:

  * Keep presentation and logic independent.
  * Avoid tightly coupled components.

### 🔹 Custom Hooks

* Each component’s business logic should be extracted into a dedicated custom hook.
* Name hooks following this pattern:

  ```
  <ComponentName>.hooks.ts
  ```

  Example:
  `Board.hooks.ts` for the `Board` component.

---

## 💡 Tips for Success

* Strive for **readability and reusability** over quick hacks.
* Use **React best practices** (e.g., functional components, memoization when needed).
* Consider edge cases (e.g., invalid words, repeated letters).
* Keep components small and focused on a single responsibility.

---

## ✅ Deliverables

* A functional **Wordle** gamee