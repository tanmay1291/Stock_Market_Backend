import mongoose from "mongoose"

const connectDatabase = async ()=>{
try {
        await mongoose.connect(`${process.env.MONGO_URI}/StockMarketDB`)
        console.log("Connection Successful")
    }

 
catch (error) {
    console.log(error)
}
}

export  {connectDatabase};
