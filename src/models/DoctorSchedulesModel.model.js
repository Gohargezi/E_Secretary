import { pool } from '../db/index.js';

class DoctorSchedules {

    // اضافه کردن یک برنامه زمانی
    static async addSchedule(data) {
        const query = `
            INSERT INTO doctor_schedules
                (doctor_id, center_id, day_of_week, start_time, end_time, is_active)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;

        const values = [
            data.doctor_id,
            data.center_id || null,
            data.day_of_week,
            data.start_time,
            data.end_time,
            data.is_active ?? true
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // ویرایش برنامه زمانی
    static async updateSchedule(scheduleId, data) {
        const query = `
            UPDATE doctor_schedules SET
                doctor_id = COALESCE($1, doctor_id),
                center_id = COALESCE($2, center_id),
                day_of_week = COALESCE($3, day_of_week),
                start_time = COALESCE($4, start_time),
                end_time = COALESCE($5, end_time),
                is_active = COALESCE($6, is_active)
            WHERE schedule_id = $7
            RETURNING *;
        `;

        const values = [
            data.doctor_id || null,
            data.center_id || null,
            data.day_of_week || null,
            data.start_time || null,
            data.end_time || null,
            data.is_active ?? null,
            scheduleId
        ];

        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // گرفتن تمام برنامه‌های یک دکتر
    static async getSchedulesByDoctor(doctorId) {
        const query = `
            SELECT *
            FROM doctor_schedules
            WHERE doctor_id = $1
            ORDER BY day_of_week, start_time;
        `;
        const values = [doctorId];

        const { rows } = await pool.query(query, values);
        return rows;
    }

    // گرفتن برنامه‌های یک روز خاص
    static async getSchedulesByDay(dayOfWeek) {
        const query = `
            SELECT *
            FROM doctor_schedules
            WHERE day_of_week = $1
            ORDER BY start_time;
        `;
        const values = [dayOfWeek];

        const { rows } = await pool.query(query, values);
        return rows;
    }

    // گرفتن تمام برنامه‌های یک مرکز پزشکی
    static async getSchedulesByCenter(centerId) {
        const query = `
            SELECT *
            FROM doctor_schedules
            WHERE center_id = $1
            ORDER BY day_of_week, start_time;
        `;
        const values = [centerId];

        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default DoctorSchedules;
