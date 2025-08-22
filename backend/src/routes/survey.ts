import { Router } from "express";
import { db } from "../db";
import { auth } from "../middleware/auth";
const router=Router();
router.post("/",auth,async(req:any,res)=>{
    const{name,age,gender,income,conditions}=req.body;
    await db.query("INSERT INTO surveys (userId,name,age,gender,income,conditions) VALUES(?,?,?,?,?,?)",[req.user.id,name,age,gender,income,conditions]);
    res.json(req.body);
});
router.get("/",auth,async(req:any,res)=>{
    const[rows]=await db.query("SELECT * FROM surveys WHERE userId =?",[req.user.id]);
    res.json(rows);
});
export default router;