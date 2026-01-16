'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Voyages', [
      {
        titre: 'Découverte du Japon',
        dateDepart: '2026-04-01',
        dateRetour: '2026-04-15',
        dureeJours: 15,
        prixBase: 2500,
        placesDisponibles: 5,
        destinationId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        titre: 'Rome et Toscane',
        dateDepart: '2026-05-10',
        dateRetour: '2026-05-20',
        dureeJours: 10,
        prixBase: 1800,
        placesDisponibles: 8,
        destinationId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Voyages', null, {});
  }
};
