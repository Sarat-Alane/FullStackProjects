const pool = require("../config/database");

const getSubjectCode = async (subject) => {
  console.log(subject);
  const [subjectRow] = await pool.execute(
    `select subjectCode from subjects where subjectname = ?`,
    [subject]
  );
  console.log(subjectRow);
  console.log(subjectRow[0].subjectCode)
  return subjectRow[0].subjectCode;
};

module.exports = {getSubjectCode}