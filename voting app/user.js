import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
    provider: String,
    providerId: String,
    displayName: String,
    email: String,
    photo: String,
    createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.User || mongoose.model('User', UserSchema);