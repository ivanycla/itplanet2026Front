import type { VacantionCreateRequest } from "../model/types";
import type { Vacation } from "../model/types";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const CreateVacantion = async ({title,description,type,imageUrl,workFormat,city,exactAddress,longitude,latitude,deadline,salary}
    :VacantionCreateRequest):Promise<Vacation> =>{
        
        try {
            const token = localStorage.getItem("token");
            const response = await fetch (`${API_BASE_URL}/opportunities`,{
                method:"POST",
               headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
        body:JSON.stringify({
            title,
            description,
            type,
            workFormat,
            city,
            exactAddress,
            latitude,
            longitude,
            deadline,
             imageUrl,
            salary
        })

    })  
    if (!response.ok) {
  const errorText = await response.text();
  throw new Error(`Error ${response.status}: ${errorText}`);
}
        const data = await response.json();
            return data
        } catch (error) {
            console.log(error);
            throw new Error
        }

    }
