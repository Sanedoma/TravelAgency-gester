'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class VoyageActivite extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      VoyageActivite.belongsTo(models.Voyage, {
        foreignKey: 'voyageId'
      });
      VoyageActivite.belongsTo(models.Activite, {
        foreignKey: 'activiteId'
      });
    }
  }
  VoyageActivite.init({
    voyageId: DataTypes.INTEGER,
    activiteId: DataTypes.INTEGER,
    jour: DataTypes.INTEGER,
    ordre: DataTypes.INTEGER,
    type: DataTypes.ENUM('Visite', 'Sport', 'Gastronomie', 'Shopping', 'Spectacle'),
    niveauPhysique: DataTypes.ENUM('Faible', 'Modéré', 'Élevé'),
    ageMinimum: DataTypes.INTEGER,
    estInclus: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'VoyageActivite',
  });
  return VoyageActivite;
};