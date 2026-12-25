import express from 'express';
import { getTodos} from '../controllers/todo.controller.js';
const todoRouter = express.Router();


todoRouter.get('/', getTodos)



export default todoRouter;
