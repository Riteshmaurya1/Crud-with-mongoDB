const express = require("express");
const authRouter = express.Router();
const { signUp, signIn } = require("../controller/authController");

authRouter.post("/auth/signup", signUp);
authRouter.post("/auth/signin", signIn);

module.exports = authRouter;
