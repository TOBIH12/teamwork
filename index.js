require('dotenv').config();
const express = require('express');
const pool = require('./db')
const cors = require('cors');
const upload = require('express-fileupload');
const usersV1 = require('./routes/v1/users');

const PORT = process.env.PORT || 5000;



const app = express();


app.use(express.json());
app.use(express.urlencoded({extended: true}));
 
app.use(upload({
    useTempFiles: true,
    tempFileDir: '/tmp/' // or any temp dir
  }));

app.use(cors());

  app.use('/api/v1/users', usersV1);




  pool.connect()
.then(() => console.log('Connected to the postGreSql database!'))
.catch((err) => console.error('Database connection error', err.stack));

  app.listen(PORT, () => console.log(`Server is runnung on port ${PORT}`))


module.exports = app;