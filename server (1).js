const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const helmet = require('helmet');
const compression = require('compression');
const app = express();

app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./pvn.db');

db.serialize(()=>{
 db.run(`CREATE TABLE IF NOT EXISTS articles(
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created DATETIME DEFAULT CURRENT_TIMESTAMP
 )`);
});

app.get('/api/articles',(req,res)=>{
 db.all('SELECT * FROM articles ORDER BY created DESC',(e,r)=>res.json(r));
});

app.post('/api/articles',(req,res)=>{
 const {title,content}=req.body;
 if(!title||!content) return res.status(400).json({error:'Missing fields'});
 db.run('INSERT INTO articles(title,content) VALUES(?,?)',[title,content]);
 res.json({success:true});
});

app.listen(3000,()=>console.log('PVN production server running on port 3000'));
