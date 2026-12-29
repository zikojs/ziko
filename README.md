# ZikoJS
  
**A JavaScript ecosystem for building interactive applications, tools, and experiences.**

ZikoJS is a lightweight, modular JavaScript ecosystem built around a dependency-free core. It provides tools for DOM composition, fine-grained reactivity, mathematical computing, routing, and application development.

Beyond the core framework, the ecosystem brings together integrations, interactive computing tools, content components, rendering capabilities, and specialized projects.

- [Documentation](https://zikojs-docs.netlify.app/)
- [GitHub Organization](https://github.com/zikojs)

## Getting Started

Install the core package:

```bash
npm install ziko
```

Or scaffold a new project:

```bash
npx create-ziko
```

## Core Framework

At the center of the ecosystem is `ziko`, a lightweight JavaScript framework for building reactive interfaces directly on the DOM.

Its architecture is organized into focused, composable modules:

| Module | Description |
|---|---|
| **DOM** | Create, compose, and manipulate HTML, SVG, and MathML elements. |
| **Reactivity** | Build reactive interfaces with fine-grained, node-level updates. |
| **Events** | Handle DOM events and custom event communication. |
| **Math** | Mathematical utilities and extended array operations. |
| **Time** | Scheduling, delays, debouncing, throttling, and time utilities. |
| **Routing** | Manage application navigation and routing. |
| **Utilities** | General-purpose helpers for application development. |

The core is designed to remain lightweight while allowing applications to adopt additional functionality when needed.

## Extended Array Programming

**Extended Array Programming (EAP)** is a functional programming paradigm for transforming nested data structures through composable array operations.

It introduces a unified approach to applying transformations across arrays and nested structures, providing a foundation for expressive data manipulation.

EAP is implemented in the ZikoJS ecosystem through `mapfun` and forms an important foundation for mathematical computing projects such as Numz.

**Research**

[Extended Array Programming: A Functional Approach to Transforming Nested Datastructures](https://zenodo.org/records/24651995)

## Ecosystem

ZikoJS extends beyond its core framework through a collection of independently maintained projects. Together, they provide integrations, interactive computing tools, content components, rendering capabilities, and specialized libraries.

### Integrations

Connect ZikoJS with existing frameworks and development environments.

- [Integrations](https://github.com/zikojs/integrations): Astro, React, Preact, Solid, Svelte, and Vue integrations.

### Development Environments

Tools and environments for creating, authoring, and executing code across different runtimes.

- [Notebook](https://github.com/zikojs/notebook): An extensible, multi-runtime notebook environment for writing and executing code, with support for multiple JavaScript frameworks and libraries.

### Content and Components

Bring interactive content and rich media into web applications and documentation.

- **MDX**: `@zikojs/mdx` and `@zikojs/vite-plugin-mdx`.
- [Rehype Plugins](https://github.com/zakarialaoui10/rehype-plugins): A collection of plugins for embedding interactive content and rich media into Markdown and HTML workflows.
- **Zextra**: `zextra`, `@zikojs/atropos`, and `@zikojs/lottie`.

### Graphics and Creative Coding

Tools for graphics, visualization, animation, and creative experiences.

- **Three**: Three.js integration.
- **P5.js**: Creative coding integration.
- **Animations**: `@zikojs/gsap` and `@zikojs/motion`.
- **Icons**: `@zikojs/lucide`, `@zikojs/fa`, and `@zikojs/feather-icons`.


### Successor Projects

Independent projects that build upon and extend the concepts and capabilities of the ZikoJS ecosystem.

- [Numz](https://github.com/zikojs/numz): Numerical computing and mathematical operations built around Extended Array Programming.
- [UFBR](https://github.com/zikojs/ufbr): Universal File-Based Router, supporting multiple JavaScript frameworks.

## Community and Contributions

ZikoJS is an evolving open-source ecosystem. Contributions, ideas, discussions, and suggestions are welcome.

- [GitHub Organization](https://github.com/zikojs)
- [Report an Issue](https://github.com/zikojs/ziko/issues)

Explore the repositories, experiment with the packages, and help shape the ecosystem.