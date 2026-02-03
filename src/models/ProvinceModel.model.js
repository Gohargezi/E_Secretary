import {pool} from "../db/index.js";

class ProvinceModel {

    // گرفتن همه استان ها
    static async getAll() {
        const query = `SELECT * FROM province ORDER BY id;`;
        const { rows } = await pool.query(query);
        return rows;
    }
    // سرچ  در استان ها
    static async searchByName(searchString) {
        const query = `
            SELECT * FROM province
            WHERE name ILIKE $1
            ORDER BY id;
        `;
        const values = [`%${searchString}%`];
        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default ProvinceModel;
