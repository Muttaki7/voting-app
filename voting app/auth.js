import express from 'express';
import passport from '../config/passport.js';
const router = express.Router();


router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/' }), (req, res) => {
// redirect with user info to frontend
    res.redirect(process.env.FRONTEND_URL + '/?user=' + encodeURIComponent(JSON.stringify({ id: req.user._id, name: req.user.displayName })));
});


router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback', passport.authenticate('facebook', { failureRedirect: '/' }), (req, res) => {
    res.redirect(process.env.FRONTEND_URL + '/?user=' + encodeURIComponent(JSON.stringify({ id: req.user._id, name: req.user.displayName })));
});


router.get('/logout', (req, res) => {
    req.logout(() => {});
    res.send({ ok: true });
});


export default router;