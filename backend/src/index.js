// import { app } from "./app.js";

import dotenv  from "dotenv"
import { connectdatabase } from "./db/database.js";
import { app } from "./test.js";

dotenv.config({path:"./.env"})

let port = process.env.PORT
  connectdatabase().then(() =>{
app.listen(port,() =>{
    console.log("sdfsdf");
    console.log("sdfsdfsdfsdfsdff");
    console.log("sdfsdfsdfsdfsdff");
   console.log(`Server Running at ${port}`);
   
})
  })
