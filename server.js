const express=require('express'),multer=require('multer'),fs=require('fs'),path=require('path');
const app=express();const PORT=3000;
app.use(express.static('public'));app.use(express.json());
const store=multer.diskStorage({destination:(r,f,cb)=>{if(!fs.existsSync('uploads'))fs.mkdirSync('uploads');cb(null,'uploads');},filename:(r,f,cb)=>cb(null,Date.now()+path.extname(f.originalname))});
const upload=multer({storage:store});
app.post('/upload',upload.single('media'),(req,res)=>res.json({status:'ok',file:req.file.filename}));
app.listen(PORT,()=>console.log('KKE site running on http://localhost:'+PORT));
