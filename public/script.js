document.getElementById("blogform").addEventListener('submit',async ()=>{
    const title = document.getElementById('title').value
    const author = document.getElementById('author').value
    const blogtext = document.getElementById('blogtext').value

    //update nie trzeba title:title jezeli ta sama nazwa. title:tytul
    const data = {title, author, blogtext} //obiekt zapisany w skroconej wersji

    await fetch('/add-blog', {
        method:'POST',
        headers:{"Content-Type" : "application/json"},
        body:JSON.stringify(data)
    })
})