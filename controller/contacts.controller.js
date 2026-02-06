import Contact from "../models/contact.models.js";
import mongoose from "mongoose";

export const getContact = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      // const contacts = await Contact.find();

      const { page = 1, limit = 3 } = req.query;

      const option = {
        page: parseInt(page),
        limit: parseInt(limit),
      };

      const result = await Contact.paginate({}, option);

      res.render("home", {
        totalDocs: result.totalDocs,
        limit: result.limit,
        totalPages: result.totalPages,
        currentPage: result.page,
        counter: result.pagingCounter,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        contacts: result.docs,
      });
    }
  } catch (error) {
    res.send("505", { message: error });
  }
};

export const addContactPage = (req, res) => {
  res.render("add-contact");
};

export const addContact = async (req, res) => {
  // await Contact.insertOne({
  //   first_name: req.body.first_name,
  //   last_name: req.body.last_name,
  //   email: req.body.email,
  //   phone: req.body.phone,
  //   address: req.body.address,
  // });
  try {
    await Contact.create(req.body);
    res.redirect("/");
  } catch (error) {
    res.render("505", { message: error });
  }
};

export const updateContactPage = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id" });
  }

  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.render("404", { message: "Contact not found" });
    res.render("update-contact", { contact });
  } catch (error) {
    res.render("505", { message: error });
  }
};

export const updateContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id" });
  }

  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body);
    // const { first_name, last_name, email, phone, address } = req.body;
    // await Contact.findByIdAndUpdate(req.params.id, {
    //   first_name,
    //   last_name,
    //   email,
    //   phone,
    //   address,
    // });
    if (!contact) return res.render("404", { message: "Contact not found" });
    res.redirect("/");
  } catch (error) {
    res.render("505", { message: error });
  }
};

export const deleteContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid Id" });
  }

  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.render("404", { message: "Contact not found" });
    res.redirect("/");
  } catch (error) {
    res.render("505", { message: error });
  }
};

export const showContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid id" });
  }

  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.render("404", { message: "Contact Not Found" });
    res.render("show-contact", { contact });
  } catch (error) {
    res.render("500", { message: error });
  }
  // const contact = await Contact.findOne({_id: req.params.id})
};
