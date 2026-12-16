
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const User = require('../models/User');

module.exports = function (passport) {

    passport.use(
        new LocalStrategy(
            async (username, password, done) => {
                try {
                    // Find user by username
                    const user = await User.findOne({ username });

                    if (!user) {
                        return done(null, false, {
                            message: 'Incorrect username'
                        });
                    }

              
                    const match = await bcrypt.compare(
                        password,
                        user.password
                    );

                    if (!match) {
                        return done(null, false, {
                            message: 'Incorrect password'
                        });
                    }

                    // Authentication successful
                    return done(null, user);

                } catch (err) {
                    return done(err);
                }
            }
        )
    );
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);

            if (!user) {
                return done(null, false);
            }

            done(null, user);

        } catch (err) {
            done(err);
        }
    });

};
