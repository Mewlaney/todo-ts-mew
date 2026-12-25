import express from 'express';
import { addTodo, getTodos} from '../controllers/todo.controller.js';
import { todo } from 'node:test';
const todoRouter = express.Router();


todoRouter.get('/', getTodos)
todoRouter.post('/',addTodo)



export default todoRouter;
