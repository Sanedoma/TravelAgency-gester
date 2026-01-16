'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
  await queryInterface.createTable('Voyages', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER
    },
    titre: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    dateDepart: {
      type: Sequelize.DATE,
      allowNull: false
    },
    dateRetour: {
      type: Sequelize.DATE,
      allowNull: false
    },
    dureeJours: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    prixBase: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    placesDisponibles: {
      type: Sequelize.INTEGER,
      defaultValue: 20
    },
    niveauDifficulte: {
      type: Sequelize.ENUM('Facile', 'Modéré', 'Difficile', 'Expert'),
      defaultValue: 'Modéré'
    },
    typeVoyage: {
      type: Sequelize.ENUM(
        'Aventure',
        'Culturel',
        'Balnéaire',
        'Gastronomique',
        'Ecotourisme'
      )
    },
    destinationId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Destinations',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE
    }
  });

  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Voyages');
  }
};