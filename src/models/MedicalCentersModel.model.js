import { pool } from '../db/index.js';

class MedicalCenters {
    // گرفتن همه مراکز پزشکی یک شهر
    static async getAllCentersByCity(cityId) {
        const query = `
            SELECT * 
            FROM medical_centers 
            WHERE city_id = $1 AND is_active = TRUE
            ORDER BY name
        `;
        const values = [cityId];
        const { rows } = await pool.query(query, values);
        return rows;
    }

    // جستجو در مراکز پزشکی یک شهر
    static async searchCentersByCity(cityId, searchString) {
        const query = `
            SELECT * 
            FROM medical_centers 
            WHERE city_id = $1 AND is_active = TRUE
            AND name ILIKE $2
            ORDER BY name
        `;
        const values = [cityId, `%${searchString}%`];
        const { rows } = await pool.query(query, values);
        return rows;
    }

    // اضافه کردن یک مرکز پزشکی جدید
    static async addCenter(data) {
        const query = `
            INSERT INTO medical_centers (name, phone, address, city_id)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `;
        const values = [data.name, data.phone, data.address, data.city_id];
        const { rows } = await pool.query(query, values);
        return rows[0];
    }

    // ویرایش یک مرکز پزشکی
    static async updateCenter(centerId, data) {
        const query = `
            UPDATE medical_centers SET
                name = COALESCE($1, name),
                phone = COALESCE($2, phone),
                address = COALESCE($3, address),
                city_id = COALESCE($4, city_id),
                is_active = COALESCE($5, is_active)
            WHERE center_id = $6
            RETURNING *;
        `;
        const values = [
            data.name || null,
            data.phone || null,
            data.address || null,
            data.city_id || null,
            data.is_active ?? null,
            centerId
        ];
        const { rows } = await pool.query(query, values);
        return rows[0];
    }
}

export default MedicalCenters;
