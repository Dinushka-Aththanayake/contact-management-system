const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please enter your name'],
        },
        email: {
            type: String,
            required: [true, 'Please enter your email'],
            match: [/.+@.+\..+/, 'Please enter a valid email address']
        },
        phone: {
            type: String,
            required: [true, 'Please enter your phone number'],
            unique: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Contact', contactSchema);