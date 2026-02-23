const os = require('os')

// info about current user
const user=os.userInfo()
console.log(user)

/* System uptime is simply how long your computer has been running 
since it was last turned on or restarted. */
console.log(`The system uptime is ${os.uptime()} seconds`)

const currentOS={
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem()
}

console.log(currentOS)