const { Reservation, Voyage, Client } = require('../models');
const { sequelize } = require('../models');


module.exports = {

  // POST /api/reservations
  async createReservation(req, res, next) {
    const t = await sequelize.transaction();

    try {
        const { clientId, voyageId, nombrePersonnes } = req.body;

        const voyage = await Voyage.findByPk(voyageId, { transaction: t });
        if (!voyage) throw { status: 404, message: 'Voyage non trouvé' };

        if (voyage.placesDisponibles < nombrePersonnes) {
        throw { status: 400, message: 'Pas assez de places disponibles' };
        }

        const prixTotal = voyage.prixBase * nombrePersonnes;

        const reservation = await Reservation.create({
        clientId,
        voyageId,
        nombrePersonnes,
        prixTotal,
        statut: 'Confirmée'
        }, { transaction: t });

        voyage.placesDisponibles -= nombrePersonnes;
        await voyage.save({ transaction: t });

        await t.commit();
        res.status(201).json(reservation);

    } catch (error) {
        await t.rollback();
        next(error);
    }
    },

  // GET /api/reservations/client/:clientId
  async getByClient(req, res) {
    try {
      const reservations = await Reservation.findAll({
        where: { clientId: req.params.clientId },
        include: [{ model: Voyage }]
      });
      res.json(reservations);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/reservations/voyage/:voyageId
  async getByVoyage(req, res) {
    try {
      const reservations = await Reservation.findAll({
        where: { voyageId: req.params.voyageId },
        include: [{ model: Client }]
      });
      res.json(reservations);
    } catch (error) {
      next(error);
    }
  },

  // PUT /api/reservations/:id/annuler
  async cancelReservation(req, res) {
    try {
      const reservation = await Reservation.findByPk(req.params.id);
      if (!reservation) {
        return res.status(404).json({ message: 'Réservation non trouvée' });
      }

      if (reservation.statut === 'Annulée') {
        return res.status(400).json({ message: 'Réservation déjà annulée' });
      }

      const voyage = await Voyage.findByPk(reservation.voyageId);

      // Rendre les places
      voyage.placesDisponibles += reservation.nombrePersonnes;
      await voyage.save();

      reservation.statut = 'Annulée';
      await reservation.save();

      res.json({ message: 'Réservation annulée avec succès' });
    } catch (error) {
      next(error);
    }
  }

};
