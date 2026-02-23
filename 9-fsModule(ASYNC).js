// Destructuring to get the async methods (notice no 'Sync' suffix)
const {readFile, writeFile} = require('fs')

// readFile is ASYNCHRONOUS - doesn't block code execution
/*readFile('./Folder/first', 'utf8', (err, result) => {
    // This callback function runs ONLY when file reading is COMPLETE
    if(err) {
        console.log(err)  // If error occurs (file not found, permissions, etc.)
        return
    }
    else
        console.log(result)  // If successful, print file contents
})

// Code here runs IMMEDIATELY, without waiting for file to be read!
console.log("This runs before the file is read!")*/

readFile('./Folder/first', 'utf8', (err, result) => {
    if(err) {
        console.log(err)  
        return
    }
    const first=result
    readFile('./Folder/second','utf8',(err,result)=>{
        if(err) {
            console.log(err)  
            return
        }
        const second=result
        writeFile(
            './Folder/ResultAsync',
            `Result : ${first}, ${second}`,
            (err,result)=>{
                if(err){
                    console.log(err)
                    return
                }
                else
                    console.log('Done')
            }
        )
    })
})

/* 
const {readFile, writeFile} = require('fs');

let firstContent = null;
let secondContent = null;

readFile('./Folder/first', 'utf8', (err, result) => {
    if(err) {
        console.log(err);
        return;
    }
    firstContent = result;
    checkAndWrite(); // Check if both files are read
});

readFile('./Folder/second', 'utf8', (err, result) => {
    if(err) {
        console.log(err);
        return;
    }
    secondContent = result;
    checkAndWrite(); // Check if both files are read
});

function checkAndWrite() {
    // Only proceed if both files have been read
    if (firstContent !== null && secondContent !== null) {
        writeFile(
            './Folder/ResultAsync',
            `Result : ${firstContent}, ${secondContent}`,
            { flag: 'a' },
            (err) => {
                if(err) {
                    console.log(err);
                    return;
                }
                console.log('Done');
            }
        );
    }
}

Why we need checkAndWrite() in both callbacks:
Scenario 1: First file finishes first

First read completes → firstContent = "hello", secondContent = null

checkAndWrite() runs → condition fails (secondContent is null)

Second read completes → secondContent = "world"

checkAndWrite() runs → condition passes → writes file

Scenario 2: Second file finishes first

Second read completes → secondContent = "world", firstContent = null

checkAndWrite() runs → condition fails (firstContent is null)

First read completes → firstContent = "hello"

checkAndWrite() runs → condition passes → writes file

The checkAndWrite() function acts as a synchronization mechanism that waits for both async operations to complete, regardless of which finishes first.

*/