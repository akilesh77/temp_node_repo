const {readFileSync , writeFileSync} = require('fs')
/*
const fs = require('fs')
const first = fs.readFileSync('./Folder/First', 'utf8')
*/ 

const first = readFileSync('./Folder/First','utf8')
const second = readFileSync('./Folder/Second','utf8')
//console.log(first,second)

writeFileSync(
    './Folder/Result',
    `Result : ${first}, ${second}`,
    {flag:'a'} // appends to existing content 
)

//Executes line by line -> Sync