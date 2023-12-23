const { model, Schema } = require('mongoose');

module.exports = model("deneme", new Schema({
    Guild: String,
    Test: Boolean
}))