const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.get('/produk',(req, res) => {
    db.query('SELECT * FROM produk',(err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.get('/produk/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'SELECT * FROM produk WHERE id_produk = ?',
        [id],
        (err, result) => {
            if (err) throw err;

            if (result.length === 0) {
                return res.status(404).json({ message: 'Produk tidak ditemukan' });
            }

            res.json(result[0]);
        }
    );
});

app.post('/produk', (req, res) => {
    const { nama_produk, jml_stock, harga } = req.body;

    db.query(
        'INSERT INTO produk (nama_produk, jml_stock, harga) VALUES (?, ? ,?)',
        [nama_produk, jml_stock, harga],
        (err,result) => {
            if (err) throw err;
            res.json({
                message: 'Produk ditambahkan!',
                id: result.insertId
            });
        }
    );
});
app.put('/produk/:id', (req, res) => {
    const {nama_produk, jml_stock, harga} = req.body;
    const id = req.params.id;

    db.query(
        'UPDATE produk SET nama_produk=?, jml_stock=?, harga=? WHERE id_produk=?',
        [nama_produk, jml_stock, harga,id],
        (err) => {
            if (err) throw err;
            res.send(`Produk ID ${id} berhasil diupdate`);
        }
    );
});


app.delete('/produk/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'DELETE FROM produk WHERE id_produk=?',
        [id],
        (err) => {
            if (err) throw err;
            res.send(`Produk ID ${id} berhasil dihapus`);
        }
    );
});

app.listen(3000,() => console.log('Server berjalan di port 3000'));