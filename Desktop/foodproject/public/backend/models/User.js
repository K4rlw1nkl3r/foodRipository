// src/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, enum: ['cliente', 'ristoratore'] },
    personalData: {
        nome: String,
        cognome: String,
        // ... altri dati
    },
    paymentInfo: {
        // ... dati carta di credito
    }
});

// Aggiungi un pre-save hook per hashare la password
userSchema.pre('save', async function(next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const User = mongoose.model('User', userSchema);
export default User;