// src/controllers/userController.js

// Importa il modello User.js. Ricorda l'estensione .js
import User from '../models/User.js'; 

// Esporta le funzioni direttamente usando 'export const'
export const getProfile = (req, res) => {
    // Restituisce i dati dell'utente autenticato
    res.send(req.user);
};

export const updateProfile = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.user._id, req.body, { new: true });
        res.send(updatedUser);
    } catch (error) {
        res.status(400).send(error);
    }
};

export const deleteProfile = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.user._id);
        res.send({ message: 'Profilo eliminato con successo.' });
    } catch (error) {
        res.status(500).send(error);
    }
};