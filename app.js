const express = require("express")
const mongoose = require("mongoose")
const blogRoutes = require('./routes/blogRoutes')

const URIdb = 'mongodb+srv://MohammadAli:122333@database1.pptf4z5.mongodb.net/MyMongo?retryWrites=true&w=majority&appName=DataBase1'


const app = express()

// connect with database mongodb
mongoose.connect(URIdb)
    .then(result => app.listen(3000))
    .catch((err) => console.log(err))


// Middleware and Static files 
app.use(express.static("public"))
app.use(express.urlencoded())

// Register view Engine 
//app.set('veiws', "myFolder") // this is a new resgister engine with folder name  myFolder
app.set('view engine', "ejs")
 



app.get('/', (req, res)=>{
    res.redirect('/blogs')
})

// start rout 
app.get('/about', (req, res)=>{
    res.render("about", {title :"صفحه در باره ما "})
})

// routs blog

app.use('/blogs',blogRoutes)

app.use((req, res)=>{
    res.status(404).render("404", {title : "صفحه خطا"})
})

 