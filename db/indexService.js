const pool = require('./pool')

async function fetchLatestWord(){
    // await pool.query("SET search_path TO public;")
    const rows = await pool.query("SELECT word,meaning,examples,date_of_storage::text FROM words order by date_of_storage desc LIMIT 1;")
    return rows
}
async function fetchLatestTip(){
    // await pool.query("SET search_path TO public;")
    const rows = await pool.query("SELECT title,description,examples,date_of_storage::text FROM tips ORDER BY date_of_storage desc LIMIT 1;")
    return rows
}

module.exports = {
    fetchLatestWord: fetchLatestWord,
    fetchLatestTip: fetchLatestTip,
}