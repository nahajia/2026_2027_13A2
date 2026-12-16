const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();

const port = 3000;

// MySQL kapcsolat
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'jatek13A'
});

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/kepek",express.static("kepek"))

// Hello World végpont
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Lekérés
app.get('/platform', async (req, res) => {
    try {
        const [result] = await pool.query(`SELECT * FROM platform`);

        if (result.length === 0) {
            return res.status(400).json({
                error: 'Nem található'
            });
        }

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});

//jatek platform szerint
app.post('/jatekPlatform', async (req, res) => {
    const {szam}=req.body
    try {
        const [result] = await pool.query(`
            SELECT *
                from jatek
                inner join platform
                on platform.platform_id=jatek.jatek_platform_id
                where jatek.jatek_platform_id=?;
            `,[szam]);

        if (result.length === 0) {
            return res.status(400).json({
                error: 'Nem található'
            });
        }

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});
//keres ár
app.post('/keresAr', async (req, res) => {
    const {maxAr}=req.body
    try {
        const [result] = await pool.query(`
            SELECT *
                from jatek
                inner join platform
                on platform.platform_id=jatek.jatek_platform_id
                where jatek.jatek_ar<=?;
            `,[maxAr]);

        if (result.length === 0) {
            return res.status(400).json({
                error: 'Nem található'
            });
        }

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});
//keres név leiras
app.post('/keresSzo', async (req, res) => {
    const {szo}=req.body
    try {
        const [result] = await pool.query(`
            SELECT *
                from jatek
                inner join platform
                on platform.platform_id=jatek.jatek_platform_id
                where jatek.jatek_nev like ? or jatek.jatek_leiras like ?;
            `,[`%${szo}%`,`%${szo}%`]);

        if (result.length === 0) {
            return res.status(400).json({
                error: 'Nem található'
            });
        }

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});



// Szerver indítása
app.listen(port, () => {
    console.log(`Szerver fut: http://localhost:${port}`);
});