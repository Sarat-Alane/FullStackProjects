const path = require("path");
const fs = require("fs");
const express = require("express");
const ejs = require("ejs");
const bodyParser = require("body-parser")
const session = require("express-session")

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '..', 'public')))

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
    secret: "secretKey", // change this to something unique
    resave: false,              // don't save session if unmodified
    saveUninitialized: true,    // save new sessions
    cookie: { maxAge: 1000 * 60 * 30 } // session expires in 30 mins
}));

const routes = require("./routes")
app.use('/', routes)

app.listen(port, () => {
  console.log(`Server running at port: http://localhost:${port}`);
});
