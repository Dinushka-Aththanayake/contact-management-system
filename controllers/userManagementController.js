const asyncHandler =  require("express-async-handler");
const User = require("../models/userModel");
const mongoose = require("mongoose");

//@desc Register new user
//@route POST /api/users/register
//@access Public
const registerUser = asyncHandler(async (req,res) => {
    console.log(`The request body is:`, req.body);
    const {username,email,password} = req.body;
    if (!username || !email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory!");
    }

    const userExist = await User.findbyEmail(req.body.email);
    if (userExist) {
        res.status(400);
        throw new Error(`User already exists with email: ${email}`);
    }

    const newUser = await User.create({
        username,
        email,
        password
        });
    res.status(201).json({message: "User registered successfully", user: newUser});
})