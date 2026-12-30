const EventEmitter = require('events');

const ud=new EventEmitter()

ud.on('greet',(name)=>{
    console.log('Hello there 28${name}')
})

ud.on('exit',(num)=>{
    console.log('thanqu for visit ${num}')
})

ud.emit('gret,"utkarsh')
ud.emit('exit',100)