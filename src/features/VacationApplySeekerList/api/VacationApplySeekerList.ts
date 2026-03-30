import type { Otklick } from "../../../widgets/DetailPageInfoWidget/types/types";




const BASEURL = import.meta.env.VITE_API_BASE_URL;


export const VacationApplyListApi = async () :Promise<Otklick[]> =>{
    try{
        const token = localStorage.getItem("token")
        const response = await fetch (`${BASEURL}/seekers/applications`,{
            method:"GET",
             headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
        })
        if(!response.ok) {
            throw new Error(`Error geeetign lis ${response.status}`)
        }
        const data = await response.json();
        return data as Otklick[]

    }
    catch(err){
        console.log(err);
        throw new Error(`${err}`)
    }
}