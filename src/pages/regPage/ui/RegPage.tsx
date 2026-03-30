import React from "react"
import RegPageForm from "../../../widgets/RegPageForm/ui/RegPageForm";
import Header from "../../../widgets/Header/Header";




const RegPage = () => {
    return(
        <div style={{
            backgroundColor:"#D2EEFE",
            width:"100vw",
            alignItems:"center",
            overflow:"hidden",
            justifyContent:"center"
        }}>
            <Header/>
            <RegPageForm/>
        </div>
    )
}

export default RegPage;