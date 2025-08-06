const mongoose = require('mongoose')
const dotenv = require("dotenv").config() 
const Car = require("./module/Cars")
const express = require('express')
const app = express()
const methodOveride = require('method-override');


app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
app.use(methodOveride('_method'))


async function conntectToDB(){
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}

conntectToDB()

// app.get("/test" , (req, res)=>{

//     res.render(("testing.ejs"))
// })



app.get("/cars/new", (req, res)=>{

    res.render("new.ejs")
})


app.post("/cars/new", async(req,res)=>{
    console.log(req.body)
    // save the data that is in the req.body
    // using the await Car.create()
    
    
    Car.create(req.body)
    res.redirect('/cars')

})


app.get("/cars", async (req, res) => {
    const allCars = await Car.find({})
    res.render("cars.ejs", {Cars : allCars})
})

app.get('/cars/:carId', async (req , res) => {
    const foundCar = await Car.findById(req.params.carId)
    res.render("car-detail.ejs",{car: foundCar})
})


// Delete: 
app.delete("/cars/:carId", async (req, res) => {
    // try runs the code and whenever there's a problem, it will show an error.
    try {
        const deletedcar = await Car.findByIdAndDelete(req.params.carId)
        console.log(req.params.carId)
        res.redirect("/cars")
    }
     catch(error){
        console.log(error)
    }
})






// for Update: 

app.get("/cars/:carId/update", async(req, res)=>{

    const foundCar = await Car.findById(req.params.carId)
    res.render("car-update.ejs", {foundCar})

})

app.put("/cars/:carId", async (req, res) => {
    const updateCar = await Car.findByIdAndUpdate(req.params.carId, req.body);
    res.redirect("/cars");
});




app.listen(3000)