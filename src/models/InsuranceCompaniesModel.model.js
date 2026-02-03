import {pool} from '../db/index.js';


class InsuranceCompanies {
    // گرفتن همه شرکت‌های بیمه
    static async getAllInsuranceCompanies() {
    const query = 'SELECT * FROM insurance_companies WHERE is_active = TRUE ORDER BY insurance_id';
    const { rows } = await pool.query(query);
    return rows;
    }

    // جستجو در نام شرکت‌های بیمه
    static async searchInsuranceCompanies(searchString) {
    const query = `
        SELECT * 
        FROM insurance_companies 
        WHERE is_active = TRUE 
        AND name ILIKE $1
        ORDER BY insurance_id
    `;
    const values = [`%${searchString}%`];
    const { rows } = await pool.query(query, values);
    return rows;
    }
}
export default InsuranceCompanies;

