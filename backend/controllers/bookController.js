// controllers/bookController.js
const Book = require('../models/Book');
const path = require('path');
const fs = require('fs');

// Listar todos os livros
exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find({});
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar livros' });
    }
};

// Upload de um novo livro (Apenas Admin)
exports.uploadBook = async (req, res) => {
    const { title, author } = req.body;
    if (!req.file) {
        return res.status(400).json({ message: 'Nenhum arquivo enviado.' });
    }

    const newBook = new Book({
        title,
        author,
        filePath: `/uploads/${req.file.filename}`,
        filename: req.file.filename
    });

    try {
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao salvar o livro' });
    }
};

// Deletar um livro (Apenas Admin)
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Livro não encontrado' });
        }
        
        // Remove o arquivo do sistema de arquivos
        const filePath = path.join(__dirname, '..', 'uploads', book.filename);
        fs.unlink(filePath, (err) => {
            if (err) {
                console.error("Erro ao deletar o arquivo físico:", err);
                // Continua para deletar do DB mesmo assim
            }
        });
        
        await book.deleteOne(); // Use deleteOne() para remover o documento
        res.json({ message: 'Livro removido com sucesso' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar livro' });
    }
};

// Download do livro (Admin e Assinante)
exports.downloadBook = async (req, res) => {
     try {
        const book = await Book.findOne({ filename: req.params.filename });
        if (!book) {
            return res.status(404).json({ message: 'Arquivo não encontrado' });
        }
        const file = path.join(__dirname, '..', 'uploads', book.filename);
        res.download(file);
    } catch (error) {
        res.status(500).json({ message: 'Erro no download' });
    }
};