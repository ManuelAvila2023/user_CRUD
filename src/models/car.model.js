import { DataTypes } from 'sequelize';
import sequelize from '../db/connect.js';

const Car = sequelize.define('car', {
    brand : {
        type: DataTypes.STRING,
        allowNull: false
    },
    model: {
        type: DataTypes.STRING,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },  
    color: {
        type: DataTypes.STRING,
        allowNull: false
    },    
});

export default Car;