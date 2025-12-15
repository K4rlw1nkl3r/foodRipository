// /backend/routes/auth.js

import express from 'express';
// Inizializza un nuovo router di Express
const router = express.Router(); 

// Importa il controller che contiene la logica di business per l'autenticazione.
// L'estensione .js è necessaria in un ambiente con moduli ES.
import authController from '../controllers/authController.js'; 

/**
 * @description Rotta per la registrazione di un nuovo utente.
 * Accetta richieste POST all'endpoint /auth/register e le gestisce
 * tramite la funzione 'register' nel controller.
 */
router.post('/register', authController.register);

/**
 * @description Rotta per il login di un utente esistente.
 * Accetta richieste POST all'endpoint /auth/login e le gestisce
 * tramite la funzione 'login' nel controller.
 */
router.post('/login', authController.login);

/**
 * @description Rotta di base per testare che il router funzioni.
 * Accetta richieste GET e restituisce un messaggio di conferma.
 */
router.get('/', (req, res) => {
    res.send('Rotta di autenticazione funzionante!');
});

// Esporta il router per renderlo disponibile ad essere importato
// nel file principale del server (server.js).
export default router;