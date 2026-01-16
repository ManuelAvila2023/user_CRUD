import { Sequelize } from "sequelize";

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
});

export const connectDB = async () => {
    await sequelize.authenticate(); 
    console.log('Database connected');   
    await sequelize.sync({ alter: false , force: false});
    console.log('All models were synchronized successfully.');
};

export default sequelize;