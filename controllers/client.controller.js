const { Client } = require('../models');

module.exports = {

  // POST /api/clients
  async createClient(req, res) {
    try {
      const client = await Client.create(req.body);
      res.status(201).json(client);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // GET /api/clients (pagination)
  async getAllClients(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const result = await Client.findAndCountAll({
        limit,
        offset
      });

      res.json({
        total: result.count,
        page,
        pages: Math.ceil(result.count / limit),
        clients: result.rows
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/clients/:id
  async getClientById(req, res) {
    try {
      const client = await Client.findByPk(req.params.id);
      if (!client) {
        return res.status(404).json({ message: 'Client non trouvé' });
      }
      res.json(client);
    } catch (error) {
      next(error);
    }
  },

  // PUT /api/clients/:id
  async updateClient(req, res) {
    try {
      const client = await Client.findByPk(req.params.id);
      if (!client) {
        return res.status(404).json({ message: 'Client non trouvé' });
      }

      await client.update(req.body);
      res.json(client);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // DELETE /api/clients/:id
  async deleteClient(req, res) {
    try {
      const client = await Client.findByPk(req.params.id);
      if (!client) {
        return res.status(404).json({ message: 'Client non trouvé' });
      }

      await client.destroy();
      res.json({ message: 'Client supprimé' });
    } catch (error) {
      next(error);
    }
  }

};
