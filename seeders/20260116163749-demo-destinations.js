'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Destinations', [
      {
        nom: 'Japon',
        pays: 'Japon',
        continent: 'Asie',
        climat: 'Tempéré',
        monnaie: 'Yen',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nom: 'Italie',
        pays: 'Italie',
        continent: 'Europe',
        climat: 'Tempéré',
        monnaie: 'Euro',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Destinations', null, {});
  }
};
