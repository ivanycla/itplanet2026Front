import type { empoleyerInfoProfile } from "../../../entites/EmployerInfo/types/types";


const BASEURL=import.meta.env.VITE_API_BASE_URL;

export const EditProfile = async ({inn,description,logoUrl,industry,website,companyName}:empoleyerInfoProfile):Promise<empoleyerInfoProfile> =>{
    try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${BASEURL}/employers/profile`,{
            method:"PUT",
            headers:{
                Authorization: `Bearer ${token}`,
                   'Content-Type': 'application/json'
            },
            body:JSON.stringify({
                companyName,
                inn,
                description,
                logoUrl,
                industry,
                website
            })
        }
    
    )
    if(!response.ok){
        throw new Error(`error edit profile ${response.status}`)
    }

    const data = await response.json();
    return data 
    } catch (error) {
        console.log(error);
        throw new Error()
    }
}