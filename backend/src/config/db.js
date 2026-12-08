const mongoose = require('mongoose');



 
function connectToDB() {
    mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch(error => {
        console.log("Error connecting to MongoDB");
        process.exit(1);
    });
}   

module.exports = connectToDB;