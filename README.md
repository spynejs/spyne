# spyne

[![NPM version](https://img.shields.io/npm/v/spyne.svg?longCache=true&style=flat-square)](https://www.npmjs.com/package/spyne)
[![GitHub license](https://img.shields.io/github/license/spynejs/spyne.svg?longCache=true&style=flat-square)](https://github.com/spynejs/spyne/blob/master/LICENSE)
![Tests](https://github.com/spynejs/spyne/actions/workflows/tests.yml/badge.svg?branch=main)

SpyneJS is a frontend application framework that keeps generated code understandable as agents continue to change it. It is a complete framework and needs no React, Vue or Angular.

One wiring pattern, View, Behavior and Logic (VBL), carries each application's context, so a model's output is more precise. Views render to the real DOM, events and data travel on observable channels, and logic lives in pure functions.

It has run in production since 2018, including at large enterprise firms.

---

## Start a project

To start a new application, create one from a template:

```bash
npm create spyne my-app
```

or `npx spyne-cli create-app my-app`. The application comes with its pages,
navigation, build and checks in place. `--material`, `--carbon` and
`--bootstrap` create it in that design system.

## For AI agents

- **Docs as text:** [spynejs.com/llms.txt](https://spynejs.com/llms.txt) is an
  index of the docs, and [spynejs.com/docs.md](https://spynejs.com/docs.md) is
  the docs in one Markdown file.
- **MCP server:** `npx -y spyne-cli mcp` serves the grammar, the API reference,
  examples, the design systems, a project's checks and `create_app`.
- **Skills and setup files:** `npx skills add spynejs/skills`, or see
  [Agent Setup](https://spynejs.com/docs/platform/developer-tools/agent-setup).
- **In an application made from a template,** read its `AGENTS.md` first.

---

## Add to an existing project

This package, `spyne`, is SpyneJS Core: the framework that every application
created above runs on. To use it directly in a project you already have:

```bash
npm install spyne
```

---

## Usage

```javascript
import { ViewStream } from 'spyne';

// Example: create a basic ViewStream
new ViewStream({
  data: 'Hello World'
}).appendToDom(document.body);
```

---

## Documentation

Full framework documentation is available at:  
[https://spynejs.com/docs](https://spynejs.com/docs)

Learn about:
- View–Behavior–Logic (VBL) architecture for clean separation of structure, behavior, and logic
- Modular hierarchical views (ViewStreams) for scalable UI composition
- Observable behavior streams (Channels) for reactive event/data flows
- Modular logic composition (SpyneTraits) for reusable, testable functions
- Application generation, metadata wiring, and AI-collaborative workflows

---

## License

SpyneJS is licensed under the **GNU Lesser General Public License v3.0 (LGPL-3.0)**  
© 2017–2026 Relevant Context, Inc.

You may freely use SpyneJS in commercial and open-source projects under the terms of the LGPL-3.0 license. See the [LICENSE](./LICENSE) file for full details.

**Note:** This license applies only to the core SpyneJS framework.  
All proprietary components — including the CMS, metadata proxy layer, AI Assistant UI, and the Plugin MCP Ecosystem — are the intellectual property of Relevant Context, Inc. and are available under a separate commercial license.

For licensing, partnerships, or enterprise integration inquiries, contact [frank@spynejs.com](mailto:frank@spynejs.com).


---
