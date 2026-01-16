import espress from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';   
import routes from './routes/index.js';  
import errorHandler from './middlewares/errorHandler.js';

const app = espress();

//Setters
app.set('port', process.env.PORT || 6000);

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(espress.json());
app.use(espress.urlencoded({ extended: true }));

// Routes
app.use(routes);

//Handle errors (middleware de manejo de errores)
app.use(errorHandler);

export default app;