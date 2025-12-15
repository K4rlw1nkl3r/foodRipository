import mongoose from 'mongoose';
import { MONGO_URI } from './config.js'; // Modifica il percorso se necessario

const connectDB = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error('MONGO_URI non trovato nella configurazione');
    }
    
    console.info('Tentativo di connessione al database...');
    
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Database connesso con successo');
    
    mongoose.connection.on('disconnected', () => {
      console.warn('Database disconnesso');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('Connessione al database chiusa a causa di SIGINT');
      process.exit(0);
    });

  } catch (error) {
    console.error('Errore di connessione al database:', error.message);
    process.exit(1);
  }
};

export default connectDB;