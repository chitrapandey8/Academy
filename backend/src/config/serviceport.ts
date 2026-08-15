import dotenv from 'dotenv';

function Port(){
    dotenv.config();
    
}
Port();
export const port = process.env.PORT || 8000;