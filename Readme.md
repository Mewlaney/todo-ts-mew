# Todo App
A todo APP built with TypeScript and Express, in an npm workspaces monorepo.

## Requirements
Node js(v24.14.1) , express(^5.3.0) , 

## Setup

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
npm run dev -w apps/server
```

Then open http://localhost:3000/todos. You should see `[]`.

## Structure
apps/server    API
apps/web       React app
packages/shared  Shared rules and types