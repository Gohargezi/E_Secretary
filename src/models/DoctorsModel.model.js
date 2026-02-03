import bcrypt from "bcryptjs";
import { pool } from '../db/index.js';
import crypto from "crypto";

class Doctors {
    // اضافه کردن یک پزشک جدید
    static async addDoctor(data) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const query = `
            INSERT INTO doctors 
                (first_name, last_name, phone, office_phone, specialty_id, works_on_holiday,
                address, city_id, medical_license_number, visit_duration_minutes, 
                visit_interval_minutes, auth_token, password)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
            RETURNING *;
        `;

        const values = [
            data.first_name,
            data.last_name,
            data.phone,
            data.office_phone || null,
            data.specialty_id || null,
            data.works_on_holiday ?? false,
            data.address || null,
            data.city_id || null,
            data.medical_license_number || null,
            data.visit_duration_minutes || null,
            data.visit_interval_minutes || null,
            data.auth_token || null,
            hashedPassword
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // ویرایش یک پزشک
    static async updateDoctor(doctorId, data) {
        let hashedPassword = data.password ;
        if (data.password) {hashedPassword = await bcrypt.hash(data.password, 10);}
        const query = `
            UPDATE doctors SET
                first_name = COALESCE($1, first_name),
                last_name = COALESCE($2, last_name),
                phone = COALESCE($3, phone),
                office_phone = COALESCE($4, office_phone),
                specialty_id = COALESCE($5, specialty_id),
                works_on_holiday = COALESCE($6, works_on_holiday),
                address = COALESCE($7, address),
                city_id = COALESCE($8, city_id),
                medical_license_number = COALESCE($9, medical_license_number),
                visit_duration_minutes = COALESCE($10, visit_duration_minutes),
                visit_interval_minutes = COALESCE($11, visit_interval_minutes),
                auth_token = COALESCE($12, auth_token),
                password = COALESCE($13, password)
            WHERE doctor_id = $14
            RETURNING *;
        `;
        const values = [
            data.first_name || null,
            data.last_name || null,
            data.phone || null,
            data.office_phone || null,
            data.specialty_id || null,
            data.works_on_holiday ?? null,
            data.address || null,
            data.city_id || null,
            data.medical_license_number || null,
            data.visit_duration_minutes || null,
            data.visit_interval_minutes || null,
            data.auth_token || null,
            hashedPassword || null ,
            doctorId
        ];
        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // جستجو پزشکان بر اساس شهر و تخصص شون
    static async searchDoctors(cityId, specialtyId, searchString = '') {
        let query = `SELECT * FROM doctors WHERE 1=1`;
        const values = [];
        let idx = 1;
        if (cityId) {
            query += ` AND city_id = $${idx++}`;
            values.push(cityId);
        }
        if (specialtyId) {
            query += ` AND specialty_id = $${idx++}`;
            values.push(specialtyId);
        }
        if (searchString) {
            query += ` AND (first_name ILIKE $${idx} OR last_name ILIKE $${idx})`;
            values.push(`%${searchString}%`);
        }
        query += ` ORDER BY last_name, first_name`;
        const { rows } = await pool.query(query, values);
        return rows;
    }

    // پیداکردن دکتر ها بر اساس شماره تماس
    static async findByPhone(phone) {
    const query = `
        SELECT * 
        FROM doctors
        WHERE phone = $1
        LIMIT 1;
    `;
    const values = [phone];
    const { rows } = await pool.query(query, values);
    return rows[0] || null;
    }

    // لاگین دکتر ها
    static async checkDoctorLogin(phone, password) {
        const query = `
            SELECT *
            FROM doctors
            WHERE phone = $1
            LIMIT 1;
        `;
        const values = [phone];
        const { rows } = await pool.query(query, values);
        if (rows.length === 0) return null;
        const doctor = rows[0];
        const isMatch = await bcrypt.compare(password, doctor.password);
        if (!isMatch) return null;
        const authToken = crypto.randomBytes(24).toString("hex");
        const updateQuery = `
            UPDATE doctors
            SET auth_token = $1
            WHERE doctor_id = $2
            RETURNING *;
        `;
        const updateValues = [authToken, doctor.doctor_id];
        const { rows: updatedRows } = await pool.query(updateQuery, updateValues);
        return updatedRows[0];
    }

    // لاگسن با توکن احراز هویت
    static async getDoctorByToken(authToken) {
        if (!authToken) return null;
        const query = `
            SELECT *
            FROM doctors
            WHERE auth_token = $1
            LIMIT 1;
        `;
        const values = [authToken];
        const { rows } = await pool.query(query, values);
        if (rows.length === 0) return null;
        return rows[0];
    }

    //گرفتن پزشک با id
    static async getById(id) {
    const query = `
        SELECT *
        FROM doctors 
        WHERE doctor_id = $1
    `;
    const { rows } = await pool.query(query, [id]);
    return rows[0];
    }

}

export default Doctors;
