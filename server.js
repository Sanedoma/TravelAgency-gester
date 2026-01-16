const express = require("express");
const app = express();
const { sequelize } = require('./models');

app.use(express.json());

//routes principals
const clientRoutes = require('./routes/clients');
const destinationRoutes = require('./routes/destinations');
const voyageRoutes = require ('./routes/voyages');
const reservationRoutes = require('./routes/reservations');

app.use('/api/clients', clientRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/voyages', voyageRoutes);
app.use('/api/reservations', reservationRoutes);

const PORT = 5643;

const errorMiddleware = require('./middleware/error.middleware');
app.use(errorMiddleware);

sequelize.authenticate()
    .then(() => {
        console.log('Connexion DB OK');
        app.listen(PORT, () => {
            console.log(`Serveur lancé sur http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Erreur DB:', err);
    });