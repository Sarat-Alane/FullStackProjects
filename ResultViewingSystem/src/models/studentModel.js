const pool  = require("../config/database")

const getEntryTable = async () => {
    const [results] = await pool.execute(`select I.seatno as SeatNo, concat_ws(" ", I.fname, I.mname, I.lname) as Name, M.percentage, M.grade from studentinfo I Inner Join studentmarks M ON I.seatno = M.seatno;`)
    return [results];
}

const addStudentInfo = async(studentDataObj) => {
    let {fname, mname, lname, mothername, standard, dob, seatno, division, rollno, mathsMarks, scienceMarks, ssMarks, lang1Code, lang1Marks, lang2Code, lang2Marks, lang3Code, lang3Marks, electiveCode, electiveMarks, percentage, grade} = {...studentDataObj};
    await pool.execute(`insert into studentinfo (seatno, fname, mname, lname, mothername, standard, division, rollno, dob) values (?,?,?,?,?,?,?,?,?)`, [seatno, fname, mname, lname, mothername, standard, division, rollno, dob]);
    await pool.execute(`insert into studentmarks (seatno, mathsmarks, sciencemarks, ssmarks, lang1code, lang1marks, lang2code, lang2marks, lang3code, lang3marks, electivecode, electivemarks, percentage, grade) values (?,?,?,?,?,?,?,?,?,?,?,?, ?, ?)`,[seatno, mathsMarks, scienceMarks, ssMarks, lang1Code, lang1Marks, lang2Code, lang2Marks, lang3Code, lang3Marks, electiveCode, electiveMarks, percentage, grade]);
}

const verifyStudent = async (studentSeatNo, studentPassword) => {
    console.log(`Student with seatNo ${studentSeatNo} has password ${studentPassword}`);
    const [results] = await pool.execute(`select * from studentinfo where seatno = ?`, [studentSeatNo])
    return results[0];
}

const getResultData = async (seatno) => {
    const [resultArray] = await pool.execute(`select concat_ws(" ", fname, mname, lname) as name, I.*, M.* from studentinfo I inner join studentmarks M on I.seatno=M.seatno where I.seatno = ?`, [seatno]);
    
    console.log(resultArray[0])
    return resultArray[0];
}

module.exports = {getEntryTable, addStudentInfo, verifyStudent, getResultData}