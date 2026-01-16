'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Reservation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Reservation.belongsTo(models.Client, {
        foreignKey: 'clientId'
      });
      Reservation.belongsTo(models.Voyage, {
        foreignKey: 'voyageId'
      });
    }
  }
  Reservation.init({
    clientId: DataTypes.INTEGER,
    voyageId: DataTypes.INTEGER,
    dateReservation: DataTypes.DATE,
    nombrePersonnes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1
        }
    },
    prixTotal: DataTypes.DECIMAL,
    statut: DataTypes.ENUM('Confirmée', 'En attente', 'Annulée')
  }, {
    sequelize,
    modelName: 'Reservation',
  });
  return Reservation;
};