import {pool} from "../db/index.js";

class SpecialtyModel {

    // گرفتن همه تخصص های پزشکی
    static async getActiveSpecialties() {
        const query = `
            SELECT * FROM specialties
            WHERE is_active = TRUE
            ORDER BY name;
        `;

        const { rows } = await pool.query(query);
        return rows;
    }

    // سرچ در تخصص های پزشکی
    static async searchActiveSpecialties(searchString) {
        const query = `
            SELECT * FROM specialties
            WHERE is_active = TRUE
            AND name ILIKE $1
            ORDER BY name;
        `;

        const values = [`%${searchString}%`];
        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default SpecialtyModel;
