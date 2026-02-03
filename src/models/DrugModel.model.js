import {pool} from "../db/index.js";

class DrugModel {

    // لیست همه داروها یا جستجو در نام دارو
    static async searchDrugs(searchString) {
        let query;
        let values = [];
        if (!searchString || searchString.trim() === "") {
            query = `
                SELECT * FROM drugs
                ORDER BY drug_name ASC
            `;
        } else {
            query = `
                SELECT *
                FROM drugs
                WHERE drug_name ILIKE $1
                ORDER BY drug_name ASC
            `;
            values = [`%${searchString}%`];
        }

        const { rows } = await pool.query(query, values);
        return rows;
    }
}

export default DrugModel;
