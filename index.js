const express= require("express");


const {connectMongoDB} = require("./connection");

const{logReqRes} = require("./middlewares");

const userRouter = require("./routers/user");

const app = express();
const PORT = 8000;

//connection
connectMongoDB("mongodb://localhost:27017/youtube-app-1")  // put our MongoDB url here this my don't use my url because you have to use your own url of MongoDB
.then(()=>{
    console.log("MongoDB connected");
}).catch((err)=>{
    console.log("MongoDB connection error",err);
});

//Middleware --plugin
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(logReqRes("log.txt"));


//routers
app.use("/api/users",userRouter);

    

app.listen(PORT,()=>console.log("server start port:",PORT));
