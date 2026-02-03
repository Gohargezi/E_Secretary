import { pool } from '../db/index.js';

class Prescriptions {

    // اضافه کردن نسخه جدید
    static async addPrescription(data) {
        const query = `
            INSERT INTO prescriptions
                (appointment_id, drug_id, dosage, notes)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;

        const values = [
            data.appointment_id,
            data.drug_id || null,
            data.dosage || null,
            data.notes || null
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // ویرایش نسخه
    static async updatePrescription(prescriptionId, data) {
        const query = `
            UPDATE prescriptions SET
                appointment_id = COALESCE($1, appointment_id),
                drug_id = COALESCE($2, drug_id),
                dosage = COALESCE($3, dosage),
                notes = COALESCE($4, notes)
            WHERE prescription_id = $5
            RETURNING *;
        `;

        const values = [
            data.appointment_id || null,
            data.drug_id || null,
            data.dosage || null,
            data.notes || null,
            prescriptionId
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // گرفتن تمام نسخه‌های یک نوبت
    static async getPrescriptionsByAppointment(appointmentId) {
        const query = `
            SELECT *
            FROM prescriptions
            WHERE appointment_id = $1
            ORDER BY prescription_id;
        `;
        const values = [appointmentId];

        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default Prescriptions;
