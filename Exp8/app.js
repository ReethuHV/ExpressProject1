
const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
mongoose.connect('mongodb://127.0.0.1:27017/AuthDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);
app.listen(3000, () => {
    console.log('Server running on port 3000');
});

module.exports=app;
