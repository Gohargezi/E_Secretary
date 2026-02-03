import { pool } from '../db/index.js';

class Appointments {

    // اضافه کردن نوبت جدید
    static async addAppointment(data) {
        const query = `
            INSERT INTO appointments
                (doctor_id, patient_id, appointment_date, appointment_time, duration_minutes, status)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;

        const values = [
            data.doctor_id,
            data.patient_id,
            data.appointment_date,
            data.appointment_time,
            data.duration_minutes,
            data.status || 'active'
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // ویرایش نوبت
    static async updateAppointment(appointmentId, data) {
        const query = `
            UPDATE appointments SET
                doctor_id = COALESCE($1, doctor_id),
                patient_id = COALESCE($2, patient_id),
                appointment_date = COALESCE($3, appointment_date),
                appointment_time = COALESCE($4, appointment_time),
                duration_minutes = COALESCE($5, duration_minutes),
                status = COALESCE($6, status)
            WHERE appointment_id = $7
            RETURNING *;
        `;

        const values = [
            data.doctor_id || null,
            data.patient_id || null,
            data.appointment_date || null,
            data.appointment_time || null,
            data.duration_minutes || null,
            data.status || null,
            appointmentId
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // گرفتن نوبت‌های یک دکتر در یک روز
    static async getAppointmentsByDoctorAndDate(doctorId, date) {
        const query = `
            SELECT *
            FROM appointments
            WHERE doctor_id = $1
              AND appointment_date = $2
            ORDER BY appointment_time;
        `;
        const values = [doctorId, date];

        const { rows } = await pool.query(query, values);
        return rows;
    }

    // گرفتن نوبت‌های یک بیمار
    static async getAppointmentsByPatient(patientId) {
        const query = `
            SELECT *
            FROM appointments
            WHERE patient_id = $1
            ORDER BY appointment_date DESC, appointment_time DESC;
        `;
        const values = [patientId];

        const { rows } = await pool.query(query, values);
        return rows;
    }

    // گرفتن همه نوبت‌های فعال یک دکتر
    static async getActiveAppointments(doctorId) {
        const query = `
            SELECT *
            FROM appointments
            WHERE doctor_id = $1
              AND status = 'active'
            ORDER BY appointment_date, appointment_time;
        `;
        const values = [doctorId];

        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default Appointments;
