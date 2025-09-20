const pool = require("../config/database")

const verifyFaculty = async (facultyID, facultyPassword) => {
    let [results] = await pool.query(`Select facultyID, facultyPassword from faculty where facultyID = ? and facultyPassword = ?`, [facultyID, facultyPassword])
    return [results];
}



module.exports = {verifyFaculty};