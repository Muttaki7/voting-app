// Create poll
router.post('/', async (req, res) => {
    try {
        const { title, description, options } = req.body;
        const opts = options.map(o => ({ text: o }));
        const p = await Poll.create({ title, description, options: opts, createdBy: req.user?._id });
        res.json(p);
    } catch (e) { res.status(500).json({ error: e.message }); }
});


// Get all polls
router.get('/', async (req, res) => {
    const polls = await Poll.find().sort({ createdAt: -1 }).limit(50);
    res.json(polls);
});


// Get poll
router.get('/:id', async (req, res) => {
    const p = await Poll.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
});


// Vote
router.post('/:id/vote', async (req, res) => {
    try {
        const { optionIndex } = req.body;
        const poll = await Poll.findById(req.params.id);
        if (!poll) return res.status(404).json({ error: 'Not found' });
        poll.options[optionIndex].votes += 1;
        await poll.save();
// Emit via socket (we'll handle from server.js)
        req.app.get('io').emit('poll_updated', poll);
        res.json(poll);
    } catch (e) { res.status(500).json({ error: e.message }); }
});


export default router;