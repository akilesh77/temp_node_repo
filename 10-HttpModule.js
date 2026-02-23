const http = require('http')

/*const server = http.createServer((req,res)=>{
    res.write('Welcome to our home page')
    res.end()
})

server.listen(5000)  // Type localhost:5000 in browser, you will see 'Welcome to our home page'
*/

const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('Welcome to our home page')
    }
    else if(req.url==='/about'){
        res.end('Here is our short history')
    }
    else{
        res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href='/'> back home </a>
        `)
    }
})

server.listen(5000)
 