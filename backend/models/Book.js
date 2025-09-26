const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    filePath: { type: String, required: true }, 
    filename: { type: String, required: true } 
});

module.exports = mongoose.model('Book', BookSchema);