import { Router } from 'express';
import { create, getAll } from '../controllers/product.controller.js';  

const productRouter = Router();

productRouter.get('/products', getAll);
productRouter.post('/products', create);


export default productRouter;
