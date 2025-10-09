const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const { protect } = require('./middleware/authMiddleware');
const upload = require('./middleware/uploadMiddleware');
const { register, login } = require('./controllers/authController');
const { postDonation, getDonations } = require('./controllers/donationController');
const { acceptMatch } = require('./controllers/matchController');
const { sendMessage, getChat } = require('./controllers/chatController');
const { getDashboard } = require('./controllers/dashboardController');
const User = require('./models/User');

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Routes
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);

app.post('/api/donations', protect, upload.array('photos', 5), (req, res) => {
  req.io = io; // Pass io to controller
  postDonation(req, res);
});
app.get('/api/donations', protect, getDonations);

app.post('/api/matches/accept', protect, acceptMatch);

app.post('/api/chats/:chatId/send', protect, (req, res) => {
  req.io = io;
  sendMessage(req, res);
});
app.get('/api/chats/:chatId', protect, getChat);

app.get('/api/dashboard', protect, getDashboard);

// Socket.io
io.on('connection', socket => {
  console.log('User connected:', socket.id);

  socket.on('registerUser', async userId => {
    await User.findByIdAndUpdate(userId, { socketId: socket.id });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));