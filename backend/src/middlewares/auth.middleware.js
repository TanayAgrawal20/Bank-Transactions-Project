const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");




async function authMiddlewares(req, res, next) {

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access. Token is missing."
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId);
        
        req.user = user;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Unauthorized access. Invalid token."
        });
    }
}

module.exports = {authMiddlewares};