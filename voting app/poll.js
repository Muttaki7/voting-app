import mongoose from 'mongoose';
const OptionSchema = new mongoose.Schema({ text: String, votes: { type: Number, default: 0 } });
const PollSchema = new mongoose.Schema({
    title: String,
    description: String,
    options: [OptionSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.Poll || mongoose.model('Poll', PollSchema);