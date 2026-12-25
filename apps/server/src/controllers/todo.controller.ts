import { Request, Response } from "express";


type Todo =  {
  id: string
  title: string
  done: boolean;
  createdAt: string;
};

const todos: Todo[] = [
  {
    id: "1",
    title: "Buy milk",
    done: false,
    createdAt: "2026-12-25T01:00:00.000Z",
  },
  {
    id: "2",
    title: "Learn TypeScript",
    done: true,
    createdAt: "2026-12-25T01:30:00.000Z",
  },
];

const getTodos = (req: Request, res: Response) => {

    res.status(200).json({
        todos : todos
    })

}

const addTodo = (req: Request, res: Response) => {
  const title = req.body?.title;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      message: "Invalid title",
    });
  }



  const newTodo = {
    id : crypto.randomUUID(),
    title: title.trim(),
    done: false,
    createdAt: new Date().toISOString(),
  }

  todos.push(newTodo);

  res.status(201).json({
    message: "Todo added successfully",
    todo: newTodo
  });
}




export { getTodos, addTodo };