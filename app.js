// const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const bcrypt = require('bcrypt');


// app.use(cookieParser());

/*app.get('/', function(req, res) { // kissi bhi route se cookie kaise set karte hein aur read bhi kaise karte hein ...
res.cookie("name", "Anirudh"); // cookie means server se browser pe kuch data store krwa dena ...
res.send("Done");

})
app.get('/read', function (req, res) { // jis bhi route pe jaaenge cookie chipak ke jaaegi backend pe
    console.log(req.cookies);
    res.send("read page");
}) */
app.get('/', function( req, res) { //encryption
    bcrypt.genSalt(10, function(err, salt) {
        bcrypt.hash("polololololo", salt, function(err, hash) {
            console.log(hash);
        });
    });
});
app.listen(3000);


