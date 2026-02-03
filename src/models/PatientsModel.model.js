import bcrypt from "bcryptjs";
import { pool } from '../db/index.js';
import crypto from "crypto";

class Patients {

    // اضافه کردن بیمار جدید
    static async addPatient(data) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const query = `
            INSERT INTO patients 
                (first_name, last_name, national_code, auth_token, birth_date, phone, insurance_id, insurance_number , password)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8 ,$9)
            RETURNING *;
        `;

        const values = [
            data.firstName,
            data.lastName,
            data.nationalCode || null,
            data.auth_token || null,
            data.birthDate || null,
            data.phone ,
            data.insurance_id || null,
            data.insurance_number || null ,
            hashedPassword 
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // ویرایش اطلاعات بیمار
    static async updatePatient(patientId, data) {
        let hashedPassword = data.password ;
        if (data.password) {hashedPassword = await bcrypt.hash(data.password, 10);}
        const query = `
            UPDATE patients SET
                first_name = COALESCE($1, first_name),
                last_name  = COALESCE($2, last_name),
                national_code = COALESCE($3, national_code),
                auth_token = COALESCE($4, auth_token),
                birth_date = COALESCE($5, birth_date),
                phone = COALESCE($6, phone),
                insurance_id = COALESCE($7, insurance_id),
                insurance_number = COALESCE($8, insurance_number) ,
                password = COALESCE($9, password)
            WHERE patient_id = $10
            RETURNING *;
        `;

        const values = [
            data.first_name || null,
            data.last_name || null,
            data.national_code || null,
            data.auth_token || null,
            data.birth_date || null,
            data.phone || null,
            data.insurance_id || null,
            data.insurance_number || null,
            hashedPassword || null ,
            patientId
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // یافتن بیمار با شماره موبایل
    static async findByPhone(phone) {
        const query = `
            SELECT * 
            FROM patients
            WHERE phone = $1
            LIMIT 1;
        `;
        const values = [phone];

        const { rows } = await pool.query(query, values);
        return rows[0] || null;
    }

    // گرفتن نام و نام خانوداگی
    static async findById(id) {
    const query = `
        SELECT first_name, last_name
        FROM patients
        WHERE patient_id = $1
        LIMIT 1;
    `;
    const values = [id];

    const { rows } = await pool.query(query, values);
    return rows[0] || null;
    }


    // لاگیم کردن بیمار
    static async checkPatientLogin(phone, password) {
        const query = `
            SELECT *
            FROM patients
            WHERE phone = $1
            LIMIT 1;
        `;
        const values = [phone];
        const { rows } = await pool.query(query, values);

        if (rows.length === 0) return null;
        const patients = rows[0];

        const isMatch = await bcrypt.compare(password, patients.password);
        if (!isMatch) return null;

        const authToken = crypto.randomBytes(24).toString("hex"); // طول 48 کاراکتر
        const updateQuery = `
            UPDATE patients
            SET auth_token = $1
            WHERE patient_id = $2
            RETURNING *;
        `;
        const updateValues = [authToken, patients.patient_id];
        const { rows: updatedRows } = await pool.query(updateQuery, updateValues);

        return updatedRows[0];
    }

    // لاگین با توکن احراز هویت
    static async getPatientByToken(authToken) {
    if (!authToken) return null;
    const query = `
        SELECT *
        FROM patients
        WHERE auth_token = $1
        LIMIT 1;
    `;
    const values = [authToken];
    const { rows } = await pool.query(query, values);
    if (rows.length === 0) return null;
    return rows[0];
    }
    
}

export default Patients;
