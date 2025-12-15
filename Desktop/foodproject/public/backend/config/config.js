import dotenv from 'dotenv';

// Carica le variabili d'ambiente dal file .env
dotenv.config();

export const MONGO_URI = process.env.MONGO_URI; // Ottieni l'URI dal file .env
