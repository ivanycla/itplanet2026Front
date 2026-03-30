import type { notification } from "../model/types";


const BASEURL = import.meta.env.VITE_API_BASE_URL

export const getNotificationList = async ():Promise<notification[]>=>{
 
 const token = localStorage.getItem("token")
 
    try {
    const response = await fetch (`${BASEURL}/notifications`,{
        method :"GET",
        headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
    })
    if(!response.ok){
        throw new Error(`error response ${response.status}`)
    }
    const data = await response.json();
    return data as notification[];

    
 } catch (error) {
    console.log(error);
    throw new Error()
 }
} 