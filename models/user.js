const mongoose = require('mongoose');

// Define the user schema for Google and GitHub authentication
let userModel = mongoose.Schema({
    provider: {
        type: String,
        required: true
    },
    providerId: {
        type: String,
        required: true
    },
    displayName: String
}, {
    collection: "users"
});

// Prevent duplicate accounts from the same authentication provider
userModel.index(
    {provider: 1, providerId: 1},
    {unique: true}
);

module.exports = mongoose.model('User', userModel);