# Todo App
A todo APP built with TypeScript and Express, in an npm workspaces monorepo.

## Requirements
Node js(v24.14.1) , express(^5.3.0) , 

## Setup

```bash
git clone https://github.com/Mewlaney/todo-ts-mew.git
cd todo-ts-mew
npm install
npm run dev -w apps/server
npm run dev -w apps/web
```

Then open http://localhost:5173/. You should see .

## Structure
apps/server    API
apps/web       React app
packages/shared  Shared rules and types(not included in this project)