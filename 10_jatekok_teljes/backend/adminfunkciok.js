const express = require('express');
const adminfunkciok = express.Router();

const pool = require('./db');


//játék felvitele
adminfunkciok.post('/jatekFelvitel', async (req, res) => {
    const { jatek_nev, jatek_ev, jatek_ertekeles, jatek_ar, jatek_leiras, jatek_kep, jatek_platform_id}=req.body
    try {
        const [result] = await pool.query(`
            insert into jatek values (null,?,?,?,?,?,?,? )
            `,[ jatek_nev, jatek_ev, jatek_ertekeles, jatek_ar, jatek_leiras, jatek_kep, jatek_platform_id]);

        res.status(200).json({message:"Sikeres felvitel!"});

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});
//játék módositása
adminfunkciok.put('/jatekModosit/:jatek_id', async (req, res) => {
    const {jatek_id}=req.params
    const { jatek_nev, jatek_ev, jatek_ertekeles, jatek_ar, jatek_leiras, jatek_kep, jatek_platform_id}=req.body
    try {
        const [result] = await pool.query(`
            update jatek set 
                jatek_nev=?, 
                jatek_ev=?, 
                jatek_ertekeles=?, 
                jatek_ar=?, 
                jatek_leiras=?, 
                jatek_kep=?, 
                jatek_platform_id=?
            where jatek_id=?
            `,[ jatek_nev, jatek_ev, jatek_ertekeles, jatek_ar, jatek_leiras, jatek_kep, jatek_platform_id, jatek_id ]);

        res.status(200).json({message:"Sikeres módosítás!"});

    } catch (err) {
        res.status(500).json({
            error: 'Adatbázis hiba',
            err
        });
    }
});



module.exports = adminfunkciok;