import {pool} from "../db/index.js";

class CityModel {

    // گرفتن تمام شهر های یک استان 
    static async getByProvince(provinceId) {
        const query = `
            SELECT * FROM city
            WHERE province_id = $1
            ORDER BY id;
        `;
        const values = [provinceId];
        const { rows } = await pool.query(query, values);
        return rows;
    }

    // سرچ در شهر های یک استان
    static async searchInProvince(provinceId, searchString) {
        const query = `
            SELECT * FROM city
            WHERE province_id = $1
            AND name ILIKE $2
            ORDER BY id;
        `;
        const values = [provinceId, `%${searchString}%`];
        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default CityModel;
