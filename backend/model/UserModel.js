const { Schema, model } = require("mongoose");
const plm = require("passport-local-mongoose");
const passportLocalMongoose = plm.default || plm;

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
});
UserSchema.plugin(passportLocalMongoose);

const UserModel = model("user", UserSchema);
module.exports = { UserModel };