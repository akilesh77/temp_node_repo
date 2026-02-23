const path=require('path')
console.log(path.sep)

const filePath=path.join('Folder', 'SubFolder', 'File')
console.log(filePath)

/*
// On Windows, you can write:
const filePath = 'Folder\\SubFolder\\File.txt'
console.log(filePath)  // Folder\SubFolder\File.txt

Why Double Backslashes (\\)?
In JavaScript strings, the backslash \ is an escape character. So:

\n = new line

\t = tab

\\ = actual backslash
*/ 

const base=path.basename(filePath)
console.log(base)

const absolute=path.resolve(__dirname,'Folder', 'SubFolder', 'File')
console.log(absolute)