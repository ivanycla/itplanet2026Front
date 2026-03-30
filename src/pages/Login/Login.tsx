import React from "react";
import LoginForm from "../../widgets/LoginForm/ui/LoginForm";
import Header from "../../widgets/Header/Header";




const Login = () =>{
    return(
         <div style={{
            backgroundColor:"#D2EEFE",
            width:"100vw",
            alignItems:"center",
            overflow:"hidden",
            justifyContent:"center"
        }}>
            <Header/>
            <LoginForm/>
        </div>
    )
}

export default Login