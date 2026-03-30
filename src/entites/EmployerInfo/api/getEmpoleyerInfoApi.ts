import type { empoleyerInfoProfile } from "../types/types";



const BASEURL = import.meta.env.VITE_API_BASE_URL

export const getEmployerInfoApi = async ():Promise<empoleyerInfoProfile> =>{
    const token = localStorage.getItem("token");
    
    try {
        const response =  await fetch (`${BASEURL}/employers/profile`,{
            method:"GET",
            headers:{
                "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
            }
        })
        if(!response.ok){
            throw new Error(`Profile info err ${response.status}`);
        }
        const data = await response.json();
        return data as empoleyerInfoProfile
    } catch (error) {
        console.log(error);
        throw new Error(`error ${error}`)
    }
}