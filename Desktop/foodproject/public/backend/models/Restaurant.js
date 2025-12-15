// src/models/Restaurant.js
import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
    nome: { type: String, required: true, unique: true },
    proprietario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    indirizzo: { type: String, required: true },
    partitaIva: { type: String, required: true, unique: true },
    telefono: String,
    menu: [{
        piatto: {
            nome: String,
            tipologia: String,
            prezzo: Number,
            ingredienti: [String],
            fotoUrl: String
        },
        disponibile: { type: Boolean, default: true }
    }]
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

export default Restaurant;