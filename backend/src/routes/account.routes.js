const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

/**
 * @route POST /api/accounts
 * @access private
 * create a new account for the authenticated user
 */

router.post("/", authMiddleware.authMiddlewares, accountController.createAccountController);


module.exports = router;