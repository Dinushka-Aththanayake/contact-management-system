const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, 'Please enter your username'],
            unique: true
        },
        email: {
            type: String,
            required: [true, 'Please enter your email'],
            unique: [true, 'Email already exists'],
            match: [/.+@.+\..+/, 'Please enter a valid email address']
        },
        password: {
            type: String,
            required: [true, 'Please enter your password']
        }
    },
    {
        timestamps: true
        }
);

module.exports = mongoose.model('User', userSchema);