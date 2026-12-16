const express = require('express');

const cors = require('cors');

const pool = require('./db');

const app = express();

const port = 3000;



app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/kepek",express.static("kepek"))


const adminfunkciok = require('./adminfunkciok');
app.use('/adminfunkciok', adminfunkciok);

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
//jatek
app.get('/jatek', async (req, res) => {
    try {
        const [result] = await pool.query(`
            SELECT * 
            FROM jatek
            `);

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
//egy játék id alapján
app.post('/jatek/:id', async (req, res) => {
    const {id}=req.params
    try {
        const [result] = await pool.query(`
            SELECT * 
            FROM jatek
            where jatek_id=?
            `,[id]);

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