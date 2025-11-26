const connection = require('../db');

function registe_new_student(req, res) {
    const { name, birth_date, whats_num, gender, device_id } = req.body;

    const checkSql = 'SELECT * FROM students WHERE device_id = ?';

    connection.query(checkSql, [device_id], (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).send('db error');
        }

        // 📌 الحالة 1: الجهاز مستخدم مع نفس الاسم → اسمح
        if (results.length > 0) {
            const existingStudent = results[0];

            if (existingStudent.name === name) {
                return res.send('This device already belongs to this student. Login allowed.');
            } else {
                return res.status(403).send('Device belongs to another student.');
            }
        }

        // 📌 الحالة 2: الجهاز أول مرة يُستخدم → سجل الطالب وخزن الـ device_id
        const insertSql = `
            INSERT INTO students (name, birth_date, whats_num, gender, device_id)
            VALUES (?, ?, ?, ?, ?)
        `;

        connection.query(insertSql, [name, birth_date, whats_num, gender, device_id], (err2) => {
            if (err2) {
                console.log(err2);
                return res.status(500).send('db error');
            }

            return res.send('User registered successfully');
        });
    });
}

module.exports = { registe_new_student };
