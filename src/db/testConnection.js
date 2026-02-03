import {pool} from "../db/index.js"

export async function testDBConnection() {
    try 
    {
        const client = await pool.connect();
        console.log('Database connection is OK!');
        client.release();
        return true ;
    } 
    catch (err) 
    {
        console.error('Database connection failed:', err);
        return false;
    }
}
