const HttpError = require('../../errorModel');
const pool = require('../../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cloudinary = require('../../cloudinaryConfig');



// Create User
// POST /api/v1/users/admin/createUser

module.exports.createUser = async (req, res, next) => {

try {
   const {firstname, lastname, email, password, gender, jobrole, department, address} = req.body;

   if(!firstname || !lastname || !email || !password || !gender || !jobrole || !department || !address){
    return next(new HttpError('All fields are required', 422));
   }

   const newEmail = email.toLowerCase();

   const emailExistsQuery = 'SELECT * FROM "userTable" WHERE email = $1';
   const emailExistsResult = await pool.query(emailExistsQuery, [newEmail]);
   console.debug('Email exists check result.rows:', emailExistsResult.rows);
   if(emailExistsResult.rows && emailExistsResult.rows.length > 0) {
    return next(new HttpError('Email already exists', 422));
   }

   if(password.trim().length < 6){
    return next(new HttpError('Password must be at least 6 characters', 422));
   }


   const salt = await bcrypt.genSalt(10);
   const hashedPassword = await bcrypt.hash(password, salt);

    const insertUserQuery = 'INSERT INTO "userTable" (firstName, lastName, email, password, gender, jobrole, department, address) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *';
    const insertUserValues = [firstname, lastname, newEmail, hashedPassword, gender, jobrole, department, address];
    const insertUserResult = await pool.query(insertUserQuery, insertUserValues);
    if(!insertUserResult){
      return next (new HttpError('Could not create user, please try again', 500));
    }

    res.status(201).json({status: 'success', data: {
      message: `User ${firstname} ${lastname} created successfully`,
      userID: insertUserResult.rows[0].userID,
      jobrole: insertUserResult.rows[0].jobrole
    }});
  
} catch (error) {
  return next (new HttpError(error.message || 'Server Error', 500));
}
};

