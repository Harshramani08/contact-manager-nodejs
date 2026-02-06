import express from "express";
const app = express();
const PORT = process.env.PORT;

import ContactRotes from "./routes/contacts.routes.js";
import connectDB from "./config/database.js";

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));
connectDB();

app.use("/", ContactRotes);


app.listen(PORT, () => {
  `The port number is localhost:${PORT}`;
});
