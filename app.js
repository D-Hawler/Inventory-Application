const express = require('express');

const app = express();

const PORT = 3000;
app.listen(PORT, (error) => {
    if (error) throw new Error(error);

    console.log(`http://localhost:${PORT}/`);
});
