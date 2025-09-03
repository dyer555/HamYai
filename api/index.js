const express = require('express')
const app = express()
const db = require('./db'); // import จาก db.js
const cors = require("cors")
app.use(express.json())
const port = 7000

   // http://localhost:7000?name='nutthapong'&age=49

  app.use(cors())
  app.delete('/delete-user/:id',async (req, res) => {
     console.log('data=',req.params)
     const {id} = req.params
     const [result] =await db.execute('DELETE  FROM user WHERE id = ?', [id])  
     res.send({
      status: 'DELETE OK',
      จำนวนDELETE:result.affectedRows
     })
})
  app.put('/edit-user/:id',async (req, res) => {
     console.log('data=',req.params)
     const {id} = req.params
     const {email,password} = req.body
     const [result] =await db.execute('UPDATE user SET email=?, password=?  WHERE id = ?', [email,password,id])  
     res.send({
      status: 'ok',
      จำนวนUPDATE:result.affectedRows
     })
})


app.post('/add-user',async (req, res) =>  {
   console.log('data=', req.body)
   const {email,password,status,image} = req.body
   const [result] = await db.execute('INSERT INTO  user (email,password,status,image) VALUES (?, ?, ?, ?)',[email,password,status,image])
    res.send({
       id: result.insertId, 
       msg: 'ok' });
})





app.get('/', async (req, res) => {
  console.log("data=", req.query)
    const [rows] = await db.query('SELECT * FROM user');
   res.json(rows);

 
})

app.get('/std',function(req, res)  {
    res.send({ 
       status:"ok",
       data:"std"
    })
     
})

 //  http://localhost:7000list?name="nutthapong"&age=90
app.get('/list',(req, res) => {
    console.log(req.query)
    res.send({
        status: 'ok',
        user: req.query
    })

})

app.listen(port, () => {
  console.log('Example app listening on port 7000')
})