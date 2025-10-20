import mysql from "mysql";
export const db = mysql.createPool({
    connectionLimit: 10,
    host: "localhost",
    user: "root",
    password: "Fofurica.10",
    database: "bd_agenda",
});

