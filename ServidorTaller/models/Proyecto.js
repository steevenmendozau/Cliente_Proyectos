'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Proyecto extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Proyecto.init({
    grupo: DataTypes.STRING,
    titulo: DataTypes.STRING,
    calificacion: DataTypes.FLOAT
  }, {
    sequelize,
    modelName: 'Proyecto',
  });
  return Proyecto;
};