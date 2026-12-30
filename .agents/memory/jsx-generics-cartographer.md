---
name: JSX generic type arguments break the dev preview
description: Why `<Component<Type> ...>` fails in Vite dev here although typecheck and build pass
---
The dev-only Replit cartographer plugin injects data attributes into JSX and corrupts elements with explicit type arguments (`<Gate<Data> ...>`), giving "Unexpected token" overlays.

**How to apply:** never put type arguments on a JSX tag; use an instantiation expression (`const DataGate = Gate<Data>`) or let inference work.
