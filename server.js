const { SerialPort } = require('serialport')

var portCom = "";

async function listPort() {
    const ports = await SerialPort.list();
    console.log(ports);
    ports.forEach(port => {
        if(port.manufacturer.includes("Arduino")){
            portCom = port.path;
        }
    })
    console.log(portCom);
}

listPort();

// // Create a port
const port = new SerialPort({
    path: portCom,
    baudRate: 4800,
})

var i = 0;
var tram = "";


function identification(tram){
    if(tram.includes("$GPGLL")){
        const split = tram.split(',');
        console.log("\n");

        //console.log(tram);

        //console.log(split);
        
        const latitude = split[1];
        const longitude = split[3];

        console.log(latitude);
        console.log(longitude);

    }
}

// // Read data that is available but keep the stream in "paused mode"
port.on('readable', function () {
    //console.log('Data:', port.read())
    const ascii = port.read().toString();
    //console.log(ascii);
    if (ascii.includes("$") || i > 0) {
        tram += ascii;
        i++;
    }
    if (ascii.includes("\r")) {
        //console.log(tram);
        identification(tram);
        tram = "";
        i = 0;
    }
})