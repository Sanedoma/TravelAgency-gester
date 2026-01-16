const { Destination, Voyage, Hebergement, Activite } = require('../models');

module.exports = {

  // POST /api/destinations
  async createDestination(req, res) {
    try {
      const destination = await Destination.create(req.body);
      res.status(201).json(destination);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // GET /api/destinations
  async getAllDestinations(req, res) {
    try {
      const destinations = await Destination.findAll();
      res.json(destinations);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/destinations/:id (avec relations)
  async getDestinationById(req, res) {
    try {
      const destination = await Destination.findByPk(req.params.id, {
        include: [
          { model: Voyage },
          { model: Hebergement },
          { model: Activite }
        ]
      });

      if (!destination) {
        return res.status(404).json({ message: 'Destination non trouvée' });
      }

      res.json(destination);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/destinations/:id/voyages
  async getVoyagesByDestination(req, res) {
    try {
      const voyages = await Voyage.findAll({
        where: { destinationId: req.params.id }
      });
      res.json(voyages);
    } catch (error) {
      next(error);
    }
  },

  // GET /api/destinations/continent/:continent
  async getByContinent(req, res) {
    try {
      const destinations = await Destination.findAll({
        where: { continent: req.params.continent }
      });
      res.json(destinations);
    } catch (error) {
      next(error);
    }
  }

};
