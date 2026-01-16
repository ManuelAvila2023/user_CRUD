import { Router } from 'express';
import { create, getAll, getOne, remove, update } from '../controllers/user.controller.js';  


const userRouter = Router();

userRouter.get('/users', getAll);
userRouter.post('/users', create);

//parameters route
userRouter.get('/users/:id',getOne);
userRouter.delete('/users/:id', remove);
userRouter.put('/users/:id', update);



export default userRouter;