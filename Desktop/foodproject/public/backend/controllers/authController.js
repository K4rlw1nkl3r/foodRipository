// src/controllers/authController.js
import User from '../models/User.js';
import bcrypt from 'bcrypt';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).send({ message: 'Utente non trovato' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send({ message: 'Password non valida' });
        }
        
        // Logica di sessione: salva l'ID dell'utente nella sessione
        req.session.userId = user._id; 
        
        res.send({ message: 'Login effettuato!', user });
    } catch (error) {
        res.status(500).send(error);
    }
};

export const logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).send({ message: 'Errore durante il logout.' });
        }
        res.clearCookie('connect.sid'); // Pulisce il cookie della sessione
        res.send({ message: 'Logout effettuato con successo.' });
    });
};