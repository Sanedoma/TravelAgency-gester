'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Clients', [
      {
        nom: 'Dupont',
        prenom: 'Jean',
        email: 'jean.dupont@test.com',
        ville: 'Paris',
        pays: 'France',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nom: 'Martin',
        prenom: 'Claire',
        email: 'claire.martin@test.com',
        ville: 'Lyon',
        pays: 'France',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Clients', null, {});
  }
};
