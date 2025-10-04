import mongoose from 'mongoose';

const ItemSchema = new mongoose. Schema({
    nome: { 
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    empresa: {
        type: String,
        required: true,
    },
    cargo: {
        type: String,
        required: true,
    }
});

export default moongoose. models. Item || mongoose. Model ( 'Item', ItemSchema);