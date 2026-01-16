'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Voyage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Voyage.belongsTo(models.Destination, {
        foreignKey: 'destinationId'
      });
      Voyage.belongsToMany(models.Client, {
        through: models.Reservation,
        foreignKey: 'voyageId',
        otherKey: 'clientId'
      });
      Voyage.belongsToMany(models.Activite, {
        through: models.VoyageActivite,
        foreignKey: 'voyageId',
        otherKey: 'activiteId'
      });
    }
  }
  Voyage.init({
    titre: DataTypes.STRING,
    description: DataTypes.TEXT,
    dateDepart: DataTypes.DATE,
    dateRetour:{
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isAfterDateDepart(value) {
          if (this.dateDepart && value <= this.dateDepart) {
            throw new Error('La date de retour doit être après la date de départ');
          }
        }
      }
    },
    dureeJours: DataTypes.INTEGER,
    prixBase: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: 'Le prix doit être positif'
        }
      }
    },
    placesDisponibles: DataTypes.INTEGER,
    niveauDifficulte: DataTypes.STRING,
    typeVoyage: DataTypes.STRING,
    destinationId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Voyage',
  });
  return Voyage;
};