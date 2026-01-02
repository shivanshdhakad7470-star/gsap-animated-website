const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 3000;

// middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: "sidcup-secret",
    resave: false,
    saveUninitialized: false,
  })
);

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// static files
app.use(express.static(path.join(__dirname, "public")));

// routes
const authRoutes = require("./routes/auth");
app.use("/", authRoutes);

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});
