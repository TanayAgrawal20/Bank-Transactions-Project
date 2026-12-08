const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");

/**
 * user register controller
 * @route POST /api/auth/register
 * @access public
 */

async function userRegisterController(req, res) {

    const { email, name, password } = req.body;

    // Validate request body
    const isExistingUser = await userModel.findOne({ 
        email : email 
    });

    if(isExistingUser) {
        return res.status(400).json({
            success: false,
            message: "User already exists with email"
        })
    }

    const newUser = await userModel.create({
        email,
        name,
        password
    });

    const token = jwt.sign({userId: newUser._id}, process.env.JWT_SECRET, 
        {expiresIn: "3d"});
    
    res.cookie("token", token)
    
    res.status(201).json({
        user: {
            _id: newUser._id,
            email: newUser.email,
            name: newUser.name
        },
        token
    });

    await emailService.sendRegistrationEmail(newUser.email, newUser.name);
}


/**
 * user login controller
 * @route POST /api/auth/login
 * @access public
 */

async function userLoginController(req, res) {

    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if(!user) {
        return res.status(401).json({
            success: false,
            message: "User does not exist with email"
        })
    }

    const isValidPassword = await user.comparePassword(password);

    if(!isValidPassword) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, 
        {expiresIn: "3d"});

    res.cookie("token", token)

    res.status(200).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        token
    });

}

module.exports = {
    userRegisterController, userLoginController
}

