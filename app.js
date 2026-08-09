const express=require('express');
const app=express();
const mongoose=require('mongoose');
const path=require('path');
const Listing=require('./Models/listing.js');
const methodOverride=require('method-override');


app.set("view engine",'ejs');
app.set('views',path.join(__dirname,'views'));

app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,'public/css')));

main().then((res)=>{console.log("Connection successful");}).catch((err)=>{console.log(err)});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderLust");
}

function asyncWrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch((err)=>next(err));
    }
}

//default
app.get('/',(req,res)=>{
    res.send("request sent successfully.");
});

//home
app.get('/listings',asyncWrap(async (req,res)=>{
    let AllListings=await Listing.find({});
    res.render('listings/index.ejs',{AllListings});
}));

//show route
app.get('/listings/:id/',asyncWrap(async (req,res)=>{
    let {id}=req.params;
    const list= await Listing.findById(id);
    res.render('listings/show.ejs',{list});
}));

//Edit request route
app.get('/listings/:id/edit',asyncWrap(async (req,res)=>{
    let {id}=req.params;
    const list= await Listing.findById(id);
    console.log(list);
    res.render('listings/edit.ejs',{list});
}));


//update route
app.put('/listings/:id/',asyncWrap(async (req,res)=>{
    let {id}=req.params;
    let {title,description,url,price,location,country}=req.body;

    try{

        let updatedString=await Listing.findByIdAndUpdate(id,
        {
            title:title,
            description:description,
            image:{
                url:url,
            },
            price:price,
            location:location,
            country:country
        },
        {new:true});

        console.log(updatedString);
        res.redirect('/listings');
    }
    catch(err){
        console.log(err);
        res.status(500).send(err.message);
    };
    
    
}));

//delete route
app.delete('/listings/:id',asyncWrap(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    console.log("deleted successfully");
    res.redirect('/listings');
}));

app.listen(8080,()=>{
    console.log("Listening on port 8080.");
})