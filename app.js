const express = require('express')
const mongoose = require("mongoose")
const app = express()

app.use(express.json())
app.use(express.static('public'))


mongoose.connect('mongodb://localhost:27017/blog')
.then(()=>console.log("jest polaczenie z baza"))
.catch(err=>console.log("blad polaczenia z baza", err))


const blogSchema = new mongoose.Schema({
    title: String,
    author: String,
    blogtext: String,
    created: {type: Date, default: Date.now},
    likes: {type: Number, default:0}
})

const Blog = mongoose.model("Blog", blogSchema)



app.post('/add-blog', (req,res)=>{
    //pobranie danych
    const {title, author, blogtext} = req.body

    const newBlog = new Blog({title, author, blogtext})
    newBlog.save() //zapis do bazy
    //sprawdzanie czy doszlo do serwera
    //console.log("dane przyszły", title)
    //musimy zakonczyc odpowedz serwera, w tym przypadku zadamy odswiezenia strony
    res.redirect('/')
})

app.listen(3000, ()=> console.log("serwer działa"))