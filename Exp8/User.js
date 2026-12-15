3. Create User Model (models/User.js)

Use Mongoose to define the user schema.
const mongoose = require(&#39;mongoose&#39;);
const userSchema = new mongoose.Schema({
username: {
type: String,
required: true,
unique: true
},
password: {
type: String,
required: true
}
});
