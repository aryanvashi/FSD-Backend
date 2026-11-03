//Using Node.js's built-in events module, create an EventEmitter. Register multiple listeners for a response event, then emit the event by passing name and id as arguments and display them in the console.

const emitter = new EventEmitter();

emitter.on('response', (name, id) => {
    console.log(`Name: ${name}, ID: ${id}`);
});

emitter.emit('response', 'John Doe', 123);