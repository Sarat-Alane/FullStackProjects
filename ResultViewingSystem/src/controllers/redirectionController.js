const path = require("path");

const redirectionController = {

logOutFaculty: async (req, res) => {
    res.redirect("/");
},

  faculty: (req, res) => {
    res.render(path.join(__dirname, "..", "/views/faculty"))
  },

  addStudentInfo: (req, res) => {
    res.sendFile(path.join(__dirname, "..", "..", "public", "studentInfo.html"))
  },

  studentMarks: (req,res) => {
    res.render(path.join(__dirname, "..", "views/studentMarks"))
  },

  result: (req, res) => {
    // res.render(path.join(__dirname, "..", "views/result"))
    res.send("Hello");
  }
};

module.exports = redirectionController;