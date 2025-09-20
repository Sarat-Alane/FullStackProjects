const {verifyFaculty} = require("../models/facultyModel")
const {getEntryTable} = require("../models/studentModel")

const facultyController = {
    verifyFaculty: async (req, res) => {
        const {facultyID, facultyPassword} = req.body;
        const results = await verifyFaculty(facultyID, facultyPassword);
        if(results.length > 0) {
            let [studentEntries] = await getEntryTable();
            res.render("faculty", {studentEntries});
        }
    },
}


module.exports = facultyController;