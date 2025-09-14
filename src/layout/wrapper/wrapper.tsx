import React, { ReactNode } from "react";
import dynamic from "next/dynamic";

const Header = dynamic(() => import("../header/header"), {ssr:false});
const Footer = dynamic(() => import("../footer/footer"), {ssr:false});

interface WrapperProps{
    children:ReactNode
}

const Wrapper:React.FC<WrapperProps> = ({children}) => {
    return(
        <>
        <Header/>
        {children}
        <Footer/>
        </>
    )
}
export default Wrapper