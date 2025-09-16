import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import User from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();


passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
    try {
        const u = await User.findById(id);
        done(null, u);
    } catch (err) { done(err); }
});


// Google
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({ provider: 'google', providerId: profile.id });
        if (!user) {
            user = await User.create({
                provider: 'google', providerId: profile.id,
                displayName: profile.displayName, email: profile.emails?.[0]?.value, photo: profile.photos?.[0]?.value
            });
        }
        done(null, user);
    } catch (err) { done(err); }
}));


// Facebook
passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL: '/auth/facebook/callback',
    profileFields: ['id', 'displayName', 'photos', 'email']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({ provider: 'facebook', providerId: profile.id });
        if (!user) {
            user = await User.create({
                provider: 'facebook', providerId: profile.id,
                displayName: profile.displayName, email: profile.emails?.[0]?.value, photo: profile.photos?.[0]?.value
            });
        }
        done(null, user);
    } catch (err) { done(err); }
}));
export default passport;
