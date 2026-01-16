import { Router } from 'express';
import { create, getAll, getOne, remove, update } from '../controllers/car.controller.js';  


const carRouter = Router();

carRouter.get('/cars', getAll);
carRouter.post('/cars', create);

//parameters route
carRouter.get('/cars/:id',getOne);
carRouter.delete('/cars/:id', remove);
carRouter.put('/cars/:id', update);



export default carRouter;