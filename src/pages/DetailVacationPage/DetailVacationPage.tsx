import React from "react";
import { useParams } from "react-router-dom";
import DtailPageInfoWidget from "../../widgets/DetailPageInfoWidget/ui/DetailPageInfoWidget";
import Header from "../../widgets/Header/Header";




const DetailVacationPage = () =>{
    const {id} =useParams()
    
    
    return(
        <div>
            <Header/>
            <DtailPageInfoWidget
            id={id}
            />
        </div>
    )
}
export default DetailVacationPage