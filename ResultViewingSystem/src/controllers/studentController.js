const session = require("express-session");
const pool = require("../config/database");
const { getEntryTable, addStudentInfo, verifyStudent, getResultData } = require("../models/studentModel");
const {getSubjectCode} = require("../models/subjectModel")

const studentController = {
  addStudentInfo: async (req, res) => {
    const { fname, lname, mname, mothername, dob, seatno, division, rollno } =
      req.body;
    const studentInfoObj = {
      fname,
      lname,
      mname,
      mothername,
      dob,
      seatno,
      division,
      rollno,
    };

    req.session.studentInfo = studentInfoObj;
    res.render("studentMarks", { studentInfoObj });
  },

  addStudentMarks: async (req, res) => {
    const {seatno, fname, mname, lname, mothername, standard, division, rollno, dob} = {...req.session.studentInfo};
    const studentInfoObj = {seatno, fname, mname, lname, mothername, standard, division, rollno, dob}
    
    studentInfoObj.standard = 10;

    let {mathsMarks, scienceMarks, ssMarks, lang1, lang1Marks, lang2, lang2Marks, lang3, lang3Marks, elective, electiveMarks} = { ...req.body };
    let studentMarksObj = {mathsMarks, scienceMarks, ssMarks, lang1, lang1Marks, lang2, lang2Marks, lang3, lang3Marks, elective, electiveMarks};

    studentMarksObj.mathsMarks = parseInt(mathsMarks);
    studentMarksObj.scienceMarks = parseInt(scienceMarks);
    studentMarksObj.ssMarks = parseInt(ssMarks);
    studentMarksObj.lang1Marks = parseInt(lang1Marks);
    studentMarksObj.lang2Marks = parseInt(lang2Marks);
    studentMarksObj.lang3Marks = parseInt(lang3Marks);
    studentMarksObj.electiveMarks = parseInt(electiveMarks);

    studentMarksObj.lang1Code = await getSubjectCode(studentMarksObj.lang1);
    studentMarksObj.lang2Code = await getSubjectCode(studentMarksObj.lang2);
    studentMarksObj.lang3Code = await getSubjectCode(studentMarksObj.lang3);
    studentMarksObj.electiveCode = await getSubjectCode(studentMarksObj.elective);

    let percentage = ((studentMarksObj.mathsMarks + studentMarksObj.scienceMarks + studentMarksObj.ssMarks + studentMarksObj.lang1Marks + studentMarksObj.lang2Marks + studentMarksObj.lang3Marks + studentMarksObj.electiveMarks)/7);
    studentMarksObj.percentage = percentage;
    console.log(studentMarksObj.percentage);

    let grade;
    if(percentage >= 90 && percentage < 100)
        grade = "E"
    else if(percentage >= 80 && percentage < 90) 
        grade = "A+"
    else if(percentage >= 70 && percentage < 80)
        grade = "A"
    else if(percentage >=55 && percentage < 70)
        grade = "B"
    else if(percentage >=40 && percentage < 55)
        grade = "C"
    else if(percentage >=35 && percentage < 40)
        grade = "D"
    else
        grade = "F"
    studentMarksObj.grade= grade;
    
    const studentDataObj = {...studentInfoObj, ...studentMarksObj}
    console.log(studentDataObj);
    await addStudentInfo(studentDataObj);
    let [studentEntries] = await getEntryTable();
    res.render("faculty", {studentEntries});
  },

  getStudentResult: async(req, res) => {
    console.log(req.body)
    let {studentSeatNo, studentPassword} = {...req.body};
    studentSeatNo = parseInt(studentSeatNo);
    studentPassword = parseInt(studentPassword)
    console.log(studentSeatNo, studentPassword);
    let studentLoginRow = await verifyStudent(studentSeatNo, studentPassword);
    let {seatno, fname, mname, lnamne, mothername, standard, division, rollno, dob} = {...studentLoginRow}
    let passwordDob = new Date(dob);
    let dobDate = passwordDob.getDate();
    let dobMonth = passwordDob.getMonth() + 1;
    let dobYear = passwordDob.getFullYear();
    console.log(rollno, dobDate, dobMonth, dobYear)
    let truePassword = `${rollno}` + `${dobDate}` + `${dobMonth}` + `${dobYear}`;
    console.log("True Password:", truePassword);
    console.log("Student Password:", studentPassword)
    if(studentPassword == truePassword) {
      const resultObject = await getResultData(seatno);
      resultObject.mathematicscode = await getSubjectCode("mathematics");
      resultObject.sciencecode = await getSubjectCode("science");
      resultObject.sscode = await getSubjectCode("social studies");
      console.log(resultObject);
      res.render("result", resultObject);
    }
    else {
      console.log("Access Denied")
      res.send("/")
    }
  }
};

module.exports = studentController;