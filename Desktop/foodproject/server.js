import 'dotenv/config'; // Carica le variabili d'ambiente dal file .env
import express from 'express'; // Framework per la creazione di app web
import mongoose from 'mongoose'; // ODM (Object Data Modeling) per MongoDB
import path from 'path'; // Utility per lavorare con i percorsi dei file
import { fileURLToPath } from 'url'; // Per risolvere __dirname in moduli ES
import session from 'express-session'; // Middleware per la gestione delle sessioni :)

// Importa i modelli e i dati iniziali
import Restaurant from './backend/models/Restaurant.js';
import mealsData from './meal.json' with { type: 'json' };

// Importa i file delle rotte
import authRoutes from './backend/routes/auth.js';
import userRoutes from './backend/routes/user.js';
import restaurantRoutes from './backend/routes/restaurant.js';
import orderRoutes from './backend/routes/order.js';
import deliveryRoutes from './backend/routes/delivery.js';

// Ricrea __dirname per i moduli ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Inizializza l'applicazione Express
const app = express();
const PORT = process.env.PORT || 3000;

// --- Connessione a MongoDB e popolamento del database ---

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log('Connesso a MongoDB! ✅');
        try {
            await seedDatabase();
        } catch (error) {
            console.error('Errore durante il popolamento del database:', error);
        }
    })
    .catch(err => console.error('Errore di connessione a MongoDB: ❌', err));

// Funzione per popolare il database con i dati iniziali
async function seedDatabase() {
    const restaurantCount = await Restaurant.countDocuments();
    if (restaurantCount === 0) {
        console.log('Popolo il database con i dati iniziali...');
        // Qui puoi creare una logica per importare i ristoranti e i piatti
        // In questo esempio, creiamo un ristorante fittizio e assegniamo tutti i piatti
        const fakeRestaurant = {
            nome: "Ristorante di Prova",
            proprietario: "60c72b2f9b1d8c001f8e4e9f", // Sostituisci con un ID utente valido
            indirizzo: "Via Roma, 1",
            partitaIva: "12345678901",
            telefono: "0123456789",
            menu: mealsData.map(meal => ({ piatto: meal, disponibile: true }))
        };

        await Restaurant.create(fakeRestaurant);
        console.log('Database popolato con successo!');
    } else {
        console.log('Il database contiene già dei dati.');
    }
}

// --- Middleware ---

app.use(express.json()); // Per leggere il body delle richieste JSON
app.use(express.urlencoded({ extended: true })); // Per leggere il body delle richieste URL-encoded
app.use(express.static(path.join(__dirname, 'frontend'))); // Serve i file statici dalla cartella 'frontend'

// Configura il middleware di sessione
app.use(session({
    secret: process.env.SESSION_SECRET, // Chiave segreta per firmare il cookie della sessione
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production', // true se in produzione con HTTPS
        maxAge: 1000 * 60 * 60 * 24 // La sessione dura 24 ore
    }
}));

// --- Rotte dell'API ---

app.use('/auth', authRoutes); // Gestione autenticazione (registrazione, login)
app.use('/api/users', userRoutes); // Gestione del profilo utente
app.use('/api/restaurants', restaurantRoutes); // Gestione dei ristoranti
app.use('/api/orders', orderRoutes); // Gestione degli ordini dei clienti
app.use('/api/deliveries', deliveryRoutes); // Gestione delle consegne

// --- Avvio del server ---

app.listen(PORT, () => {
    console.log(`Server in ascolto sulla porta ${PORT} 🚀`);
});