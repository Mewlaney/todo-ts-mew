import dotenv from "dotenv"
dotenv.config()

function required(name :string):string{

    const envData = process.env[name]

    if(!envData){
         throw new Error(`Missing environment variable: ${name}`);
    }
    
    return envData

}

const env = {
   port : Number(process.env.PORT) || 3000,
   mongo_uri : required("MONGO_URI")
}

export default env