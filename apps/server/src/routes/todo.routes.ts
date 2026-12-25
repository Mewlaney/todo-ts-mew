import express from 'express';
import { addTodo, getTodos, updateTodo} from '../controllers/todo.controller.js';
import { todo } from 'node:test';
const todoRouter = express.Router();


todoRouter.get('/', getTodos)
todoRouter.post('/',addTodo), 
todoRouter.patch("/:todoId", updateTodo )



export default todoRouter;
