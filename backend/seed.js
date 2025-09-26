require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedUsers = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany({});
    console.log('Usuários antigos removidos.');

    const users = [
        { username: 'admin', password: '123', role: 'admin' },
        { username: 'assinante', password: '123', role: 'subscriber' },
        { username: 'comum', password: '123', role: 'common' }
    ];

    for (const userData of users) {
        const user = new User(userData);
        await user.save();
    }

    console.log('Usuários criados com sucesso!');
    mongoose.disconnect();
};

seedUsers().catch(console.error);