# SCOPE 🔍
**API-to-Contract Modeling Utility**

SCOPE is a specialized tool for frontend engineers to bridge the gap between unpredictable API responses and type-safe frontend architectures.

## 🚀 Core Features
- **Inference Engine**: Recursively analyzes JSON to generate TypeScript Interfaces.
- **Runtime Safety**: Generates Zod Schemas for data validation at the edge.
- **Defensive Heuristics**: Automatically flags potential risks (null values, unique key requirements).
- **Mocking**: Instantly generates prototyping data based on field name semantics.

## 🛠️ Architectural Choices
- **React + Vite**: Chosen for near-instant HMR and modern build pipeline.
- **useReducer State Machine**: Used to manage complex transitions between IDLE, SUCCESS, and ERROR states, preventing inconsistent UI.
- **Tailwind v4**: Utilized for a high-performance, CSS-first design system.
- **Zero-Backend**: All processing happens on the client, ensuring API data privacy.

## 📦 Installation
1. `npm install`
2. `npm run dev` (Use PowerShell Bypass if restricted: `powershell -ExecutionPolicy Bypass -Command "npm run dev"`)