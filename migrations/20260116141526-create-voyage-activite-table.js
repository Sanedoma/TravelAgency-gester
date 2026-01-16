'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('VoyageActivites', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      voyageId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Voyages',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      activiteId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Activites',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      jour: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      ordre: {
        type: Sequelize.INTEGER
      },
      type: {
        type: Sequelize.ENUM(
          'Visite',
          'Sport',
          'Gastronomie',
          'Shopping',
          'Spectacle'
        )
      },
      niveauPhysique: {
        type: Sequelize.ENUM('Faible', 'Modéré', 'Élevé')
      },
      ageMinimum: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      estInclus: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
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
    await queryInterface.dropTable('VoyageActivites');
  }
};
