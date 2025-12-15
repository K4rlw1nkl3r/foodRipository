import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ristorante: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    piatti: [{
        nome: String,
        prezzo: Number,
        quantita: Number
    }],
    stato: {
        type: String,
        enum: ['ordinato', 'in preparazione', 'in consegna', 'consegnato', 'annullato'],
        default: 'ordinato'
    },
    modalitaConsegna: {
        type: String,
        enum: ['ritiro', 'domicilio'],
        required: true
    },
    indirizzoConsegna: String,
    costoTotale: Number,
    costoConsegna: { type: Number, default: 0 },
    dataOrdine: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

export default Order;