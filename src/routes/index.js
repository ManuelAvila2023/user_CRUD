import  { Router } from 'express';
// import userRouter from './user.route.js';
import productRouter from './product.route.js';
import carRouter from './car.route.js';
import userRouter from './user.route.js';

const router = Router();

router.get('/', (req, res) => {
  res.send('Hello World!');
});

//Route links
// router.use(userRouter);
router.use('/api/v1',productRouter);
router.use('/api/v1',carRouter);
router.use('/api/v1',userRouter);

export default router;