import app from "./app.js";
import { connectDB } from "./db/connect.js";

const startServer = async () => {
  try {
    await connectDB();

    app.listen(app.get('port'), () => {
      console.log(`Servidor corriendo en el puerto http://localhost:${app.get('port')}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};  

startServer();  
