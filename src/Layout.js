import FooterCompo from "./Components/FooterCompo";
import HeaderCompo from "./Components/HeaderCompo";
import ContactCompo from "./Components/ContactCompo";
import { Outlet } from "react-router-dom";

export default function Layout(){
    return(
        <>
            <HeaderCompo/>
            <main>
                <Outlet/>
            </main>
            <FooterCompo/>
            <ContactCompo />
        </>
    )
}