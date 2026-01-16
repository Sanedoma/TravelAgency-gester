const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservation.controller');

router.post('/', reservationController.createReservation);
router.get('/client/:clientId', reservationController.getByClient);
router.get('/voyage/:voyageId', reservationController.getByVoyage);
router.put('/:id/annuler', reservationController.cancelReservation);

module.exports = router;
