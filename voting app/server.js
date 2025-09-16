import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import session from 'cookie-session';
import passport from './config/passport.js';
import authRoutes from './routes/auth.js';
import pollRoutes from './routes/polls.js';


dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: process.env.FRONTEND_URL || '*', methods: ['GET','POST'] } });


app.set('io', io);


app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(express.json());
app.use(session({ name: 'session', keys: [process.env.SESSION_SECRET || 'secret'], maxAge: 24 * 60 * 60 * 1000 }));
app.use(passport.initialize());
app.use(passport.session());


app.use('/auth', authRoutes);
app.use('/api/polls', pollRoutes);


io.on('connection', (socket) => {
    console.log('socket connected', socket.id);
    socket.on('disconnect', () => console.log('socket disconnect', socket.id));
});


mongoose.connect(process.env.MONGODB_URI, { }).then(() => {
    console.log('MongoDB connected');
    const PORT = process.env.PORT || 4000;
    server.listen(PORT, () => console.log('Server listening on', PORT));
}).catch(err => console.error(err));