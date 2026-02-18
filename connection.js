const mongoose= require('mongoose');
mongoose.set('strictQuery', true);
async function connectMongoDB(url){
    //connection to mongodb
   return mongoose.connect(url)
}
module.exports={
    connectMongoDB,
}
