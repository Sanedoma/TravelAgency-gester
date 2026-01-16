const express = require('express');
const router = express.Router();
const destinationController = require('../controllers/destination.controller');

router.post('/', destinationController.createDestination);
router.get('/', destinationController.getAllDestinations);
router.get('/continent/:continent', destinationController.getByContinent);
router.get('/:id', destinationController.getDestinationById);
router.get('/:id/voyages', destinationController.getVoyagesByDestination);

module.exports = router;
