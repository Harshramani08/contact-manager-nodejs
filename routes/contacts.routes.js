import express from "express";
const routes = express.Router();

import {
  addContact,
  addContactPage,
  deleteContact,
  getContact,
  showContact,
  updateContact,
  updateContactPage,
} from "../controller/contacts.controller.js";

routes.get("/", getContact);

routes.get("/add-contact", addContactPage);

routes.post("/add-contact", addContact);

routes.get("/update-contact/:id", updateContactPage);

routes.post("/update-contact/:id", updateContact);

routes.get("/delete-contact/:id", deleteContact);

routes.get("/show-contact/:id", showContact);

export default routes;
