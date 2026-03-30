import type { Otklick } from "../../../widgets/DetailPageInfoWidget/types/types";



const BASEURL = import.meta.env.VITE_API_BASE_URL;

export const VacationOtclikListApi = async ():Promise<Otklick[]> =>{
    try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${BASEURL}/employers/profile/applications`,{
            method:"GET",
               headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
        })
        if(!response.ok){
            throw new Error(`${response.status}`)
        }
        const data = await response.json();
        return data as Otklick[]
    } catch (error) {
        console.log(error)
        throw new Error(`${error}`)
    }
} 
