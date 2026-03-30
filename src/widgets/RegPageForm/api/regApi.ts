import type { seekerData } from "../model/types";
import type { companyData } from "../model/types";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL; 

export const seekerRegistration = async (
  { name, pass, email, uni }: seekerData
): Promise<{ token: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register/seeker`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password: pass,
        displayName: name, 
        university: uni,
      }),
    });

    if (!response.ok) {
      throw new Error(`Registration failed: ${response.status}`);
    }

    const data = await response.json();
    return data; 
  } catch (err) {
    console.error(err);
    throw err; 
  }
};


export const employerRegistration = async ( { name, pass, email, companyName,inn, }:companyData):Promise<{ token: string }> =>{
    try{
        const response = await fetch (`${API_BASE_URL}/auth/register/employer`,{
            method:"POST",
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify({
                email,
                displayName:name,
                password:pass,
                companyName,
                inn
            })
        })
        if(!response.ok) {
             throw new Error(`Registration failed: ${response.status}`);
        }
        const data = await response.json();
        return data
    }
    catch(err){
        console.log(err)
        throw err
    }
}