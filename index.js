const express = require('express')   // Import express framework
const app = express()                // Create an Express application
const port = 3000                    // Define the port number

// Route for root "/"
app.get('/', (req, res) => {
  res.send('Hello World!')           // Sends response "Hello World!" when visiting http://localhost:3000/
})

// Route for "/twitter"
app.get('/twitter',(req,res) =>{
  res.send('hiteshdotcom')           // Sends "hiteshdotcom" when visiting http://localhost:3000/twitter
})
app.get('/login',(req,res)=>{
  res.send('<h1>please login </h1>')
})

// Start the server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
