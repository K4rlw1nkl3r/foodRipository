// src/middleware/authMiddleware.js
import User from '../models/User.js'; // Importa il modello User

export const isAuthenticated = async (req, res, next) => {
    // Controlla se l'ID dell'utente esiste nella sessione
    if (req.session && req.session.userId) {
        // Se l'ID esiste, cerca l'utente nel database per caricarlo nella richiesta
        try {
            const user = await User.findById(req.session.userId);
            if (user) {
                req.user = user; // Collega l'utente all'oggetto richiesta
                return next(); // L'utente è autenticato, prosegui
            } else {
                // Utente non trovato, la sessione non è più valida
                req.session.destroy();
                return res.status(401).send({ message: 'Sessione non valida.' });
            }
        } catch (error) {
            return res.status(500).send({ message: 'Errore di autenticazione.' });
        }
    } else {
        // Se non c'è una sessione, l'utente non è autenticato
        res.status(401).send({ message: 'Non autorizzato.' });
    }
};