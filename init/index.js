const mongoose=require('mongoose');
const Listing=require('../Models/listing.js');
const initData=require('./data.js');
const mongoURL="mongodb://127.0.0.1:27017/wonderLust";

async function main(){
    await mongoose.connect(mongoURL);
    console.log("Connection successful");

    await Listing.deleteMany({});
    console.log("Database is empty.");

    await Listing.insertMany(initData["data"]);
    console.log("Data saved successfully");

    await mongoose.connection.close();
}


main()
.catch((err)=>{
    console.log(err);
});
