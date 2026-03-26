const { Pool } = require('pg');

// データベース接続の設定（さっき作った「鍵」を使います）
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres', 
  password: 'new_password', 
  port: 5433,
});

// 接続確認（サーバー起動時にチェック）
pool.connect((err, client, release) => {
  if (err) {
    return console.error('データベース接続エラー:', err.stack);
  }
  console.log('PostgreSQLに無事接続されました！');
  release();
});
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// 通信の設定（違うポートからのアクセスを許可する）
app.use(cors());
// 送られてくるデータの形式をJSONに指定
app.use(express.json());

// サーバーが動いているか確認するためのテスト用ページ
app.get('/', (req, res) => {
    res.send('Kitchen Car Server is Running!');
});


// フロントからの「注文」を受け取る窓口
app.post('/api/sales', async (req, res) => {
    const { item_name, amount } = req.body;

    try {
        // 【生SQL】を手動で発行して、データベースに保存する
        const queryText = 'INSERT INTO sales (item_name, amount) VALUES ($1, $2) RETURNING *';
        const values = [item_name, amount];
        
        const result = await pool.query(queryText, values);
        
        console.log('DBに保存成功:', result.rows[0]);
        res.status(200).json({ message: '保存完了！', data: result.rows[0] });
    } catch (err) {
        console.error('保存エラー:', err);
        res.status(500).send('サーバーエラーです');
    }
});

app.listen(port, () => {
    console.log(`Server started: http://localhost:${port}`);
});

// 売上データの一覧を取得する窓口
app.get('/api/sales', async (req, res) => {
    try {
        // 【理解度チェックの復習】全件取得のSQL
        const queryText = 'SELECT * FROM sales ORDER BY created_at DESC';
        
        // 【理解度チェックの復習】バイク便（DB）の帰りを待つ
        const result = await pool.query(queryText);
        
        // 【理解度チェックの復習】行（rows）をそのままブラウザに返す
        res.json(result.rows);
    } catch (err) {
        console.error('取得エラー:', err);
        res.status(500).send('サーバーエラーです');
    }
});

// 売上データの更新窓口 (例: http://localhost:3000/api/sales/1)
app.put('/api/sales/:id', async (req, res) => {
    const { id } = req.params; // URLの末尾にあるIDを取得
    const { item_name, amount } = req.body; // 書き換えたい内容

    try {
        const queryText = 'UPDATE sales SET item_name = $1, amount = $2 WHERE id = $3 RETURNING *';
        const result = await pool.query(queryText, [item_name, amount, id]);

        if (result.rows.length === 0) {
            return res.status(404).send('指定されたIDのデータが見つかりません');
        }

        console.log('更新成功:', result.rows[0]);
        res.json({ message: '更新完了', data: result.rows[0] });
    } catch (err) {
        console.error('更新エラー:', err);
        res.status(500).send('サーバーエラーです');
    }
});

// 売上データの削除窓口
app.delete('/api/sales/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const queryText = 'DELETE FROM sales WHERE id = $1 RETURNING *';
        const result = await pool.query(queryText, [id]);

        if (result.rows.length === 0) {
            return res.status(404).send('削除するデータがありませんでした');
        }

        console.log('削除成功:', result.rows[0]);
        res.json({ message: '削除完了', deleted_data: result.rows[0] });
    } catch (err) {
        console.error('削除エラー:', err);
        res.status(500).send('サーバーエラーです');
    }
});