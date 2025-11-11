const app = require("./app.js")
require("dotenv").config();

const PORT=process.env.PORT || 3333;
app.listen(PORT, ()=>{
    console.log(`server running on port http://localhost:${PORT}`)
})