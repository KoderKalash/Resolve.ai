import "dotenv/config";

import app from "./app";

const PORT = Number(process.env.PORT) || 5000;

const startServer = async() => {
    try{
        app.listen(PORT, ()=>{
            console.log(`Server is running on ${PORT}!`)
        })
    }catch(error){
        console.error("Failed to star server:", error);
        process.exit(1);
    }
}

startServer();