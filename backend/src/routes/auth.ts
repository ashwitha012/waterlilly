import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../db";
const router=Router();
const SECRET="waterlily-secret";
router.post("/signup",async(req,res)=>{
    const{email,password}=req.body;
    const hash =await bcrypt.hash(password,10);
    try {
        await db.query("INSERT INTO  users(email,password) VALUES (?,?)",[email,hash]);
        res.json({message:"user created"});

    }
    catch(err:any) {
        res.status(400).json({error:err.message});
    }
});
router.post("/login",async(req ,res)=>{
    const{email,password}=req.body;
const[rows]:any = await db.query("SELECT * FROM users WHERE email=?",[email]);
const user=rows[0];
if(user && await bcrypt.compare(password,user.password)){
    const token =jwt.sign({id:user.id},SECRET);
    res.json({token})
}
else {
    res.status(401).json({error:"invalid credentials"});
}
});
export default router;