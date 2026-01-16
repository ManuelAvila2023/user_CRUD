import { DataTypes } from 'sequelize';
import  sequelize  from '../db/connect.js';

const User = sequelize.define('user', {
  first_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },

  last_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },

  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false
  },

  birthday: {
    type: DataTypes.DATEONLY,
    allowNull: false
  }
});

export default User;
