import type { userInfo } from "../types/type"


const BASEURL= import.meta.env.VITE_API_BASE_URL

export const getUserInfo = async ():Promise<userInfo> =>{
    const token = localStorage.getItem("token");
    
    try {
        const response = await fetch (`${BASEURL}/seekers/profile`,{
            method:"GET",
            headers:{
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
            }
        })
        
        if(!response.ok) {
            throw new Error(`Error geting info ${response.status}`);
        }
        const data = await response.json();
        return data as userInfo


    } catch (error) {
        console.log(error);
        throw new Error()
    }
}