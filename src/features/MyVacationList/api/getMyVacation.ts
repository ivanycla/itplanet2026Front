import type { Vacation } from "../../CreateVacationForm/model/types";




const BASEURL = import.meta.env.VITE_API_BASE_URL;


export const getMyVaction = async():Promise<Vacation[]>=>{
    try {
        const token = localStorage.getItem("token")
        const response = await fetch (`${BASEURL}/employers/my-opportunities`,{
            method:"GET",
            headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
        })
        if(!response.ok){
            throw new Error(`${response.status}`)
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.log(error);
        throw new Error(`${error}`)
    }
}