const { Voyage, Destination, Activite, Reservation, Client, Sequelize } = require('../models');
const { Op } = Sequelize;

module.exports = {

  // POST /api/voyages
  async createVoyage(req, res) {
    try {
      const voyage = await Voyage.create(req.body);
      res.status(201).json(voyage);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // GET /api/voyages (filtres)
  async getAllVoyages(req, res) {
    try {
      const where = {};

      if (req.query.destinationId) {
        where.destinationId = req.query.destinationId;
      }

      if (req.query.prixMax) {
        where.prixBase = { [Op.lte]: req.query.prixMax };
      }

      if (req.query.dateDepart) {
        where.dateDepart = { [Op.gte]: req.query.dateDepart };
      }

      const voyages = await Voyage.findAll({
        where,
        include: [{ model: Destination }]
      });

      res.json(voyages);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/voyages/:id
  async getVoyageById(req, res) {
    try {
      const voyage = await Voyage.findByPk(req.params.id, {
        include: [
          { model: Destination },
          {
            model: Activite,
            through: { attributes: ['jour', 'ordre', 'estInclus'] }
          }
        ]
      });

      if (!voyage) {
        return res.status(404).json({ message: 'Voyage non trouvé' });
      }

      res.json(voyage);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/voyages/prochains
  async getProchainsVoyages(req, res) {
    try {
      const now = new Date();
      const in30Days = new Date();
      in30Days.setDate(now.getDate() + 30);

      const voyages = await Voyage.findAll({
        where: {
          dateDepart: {
            [Op.between]: [now, in30Days]
          }
        }
      });

      res.json(voyages);
    } catch (error) {
      next(error);
    }
  },

  // POST /api/voyages/:id/reserver
  async reserverVoyage(req, res) {
    try {
      const { clientId, nombrePersonnes } = req.body;

      const voyage = await Voyage.findByPk(req.params.id);
      if (!voyage) {
        return res.status(404).json({ message: 'Voyage non trouvé' });
      }

      if (voyage.placesDisponibles < nombrePersonnes) {
        return res.status(400).json({ message: 'Pas assez de places disponibles' });
      }

      const prixTotal = voyage.prixBase * nombrePersonnes;

      const reservation = await Reservation.create({
        clientId,
        voyageId: voyage.id,
        nombrePersonnes,
        prixTotal,
        statut: 'Confirmée'
      });

      // Mise à jour des places
      voyage.placesDisponibles -= nombrePersonnes;
      await voyage.save();

      res.status(201).json(reservation);
    } catch (error) {
      next(error);
    }
  }

};
