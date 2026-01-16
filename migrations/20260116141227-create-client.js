'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Clients', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER
    },
    nom: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    prenom: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    email: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    telephone: {
      type: Sequelize.STRING(20)
    },
    dateNaissance: {
      type: Sequelize.DATEONLY
    },
    ville: {
      type: Sequelize.STRING(50)
    },
    pays: {
      type: Sequelize.STRING(50)
    },
    preferences: {
      type: Sequelize.TEXT
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    }
  });

  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Clients');
  }
};