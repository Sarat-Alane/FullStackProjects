const express = require("express");
const path = require("path");

const facultyController = require("../controllers/facultyController");
const studentController = require("../controllers/studentController");
const redirectionController = require("../controllers/redirectionController");
const resultController = require("../controllers/resultController");

const router = express.Router();

router.get("/", redirectionController.logOutFaculty);

router.post("/facultyLogin", facultyController.verifyFaculty);

router.get("/faculty", redirectionController.faculty);

router.get("/studentInfo", redirectionController.addStudentInfo);

router.post("/addStudentInfo", studentController.addStudentInfo);

router.post("/addStudentMarks", studentController.addStudentMarks);

router.post("/getResult", studentController.getStudentResult);

router.get("/result", redirectionController.result);

// router.get("/result", redirectionController.result)

module.exports = router;
