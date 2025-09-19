const validator = require("validator");
const userCollection = require("../db").collection("users");


let User = function (data) {
  this.data = data;
  this.name = this.data.body.username;
  this.errors = [];
};

User.prototype.validate = function () {
  this.errors = [];

  if (!this.data.body.username) {
    this.errors.push("You must provide a username.");
  } else if (!validator.isAlphanumeric(this.data.body.username)) {
    this.errors.push("Username must be alphanumeric.");
  }

  if (!this.data.body.email) {
    this.errors.push("You must provide an email.");
  } else if (!validator.isEmail(this.data.body.email)) {
    this.errors.push("Email must be valid.");
  }

  if (!this.data.body.password) {
    this.errors.push("You must provide a password.");
  } else if (
    !validator.isStrongPassword(this.data.body.password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    this.errors.push(
      "Password must be at least 8 characters long, with uppercase, lowercase, number, and symbol."
    );
  }
};

User.prototype.register = async function () {
  this.validate();

  if (!this.errors.length) {
    await userCollection.insertOne({
      username: this.data.body.username,
      email: this.data.body.email,
      password: this.data.body.password
    });
  }
};



module.exports = User;
