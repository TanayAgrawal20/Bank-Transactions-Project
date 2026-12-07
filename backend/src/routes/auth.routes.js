const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

/*POST REGISTER USER API/AUTH/REGISTER*/ 
router.post("/register", authController.userRegisterController);

/*POST LOGIN USER API/AUTH/LOGIN*/
router.post("/login", authController.userLoginController);



module.exports = router;