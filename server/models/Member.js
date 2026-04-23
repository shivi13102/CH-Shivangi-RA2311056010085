const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    contact: {
        type: String,
        trim: true
    },
    profileImage: {
        type: String, // Will store the filename of the uploaded image
        required: true
    },
    additionalDetails: {
        type: String,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);
