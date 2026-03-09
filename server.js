const express = require('express');
const app = express();
const port = 8000;

app.get('/',(rep,res) => {
    res.send('Hello World!');
});
app.listen(port,() => {
    console.log('server running on http:localhost:${port}');
});
