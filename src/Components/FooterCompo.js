import { Link, useLocation } from "react-router-dom"
import { useContext } from "react"
import HandlerContext from "../Context/HandlerContext"
export default function FooterCompo() {
    const currentPage = useLocation()
    const { openContact } = useContext(HandlerContext);
    return (
        <>
            <footer>
                <ul style={{marginBottom:"1.5rem", gap:"1rem"}}>
                    <li><Link to="/" className={currentPage.pathname === "/" ? "acctive" : ""}>Home</Link></li>
                    <li><Link to="/about" className={currentPage.pathname === "/about" ? "acctive" : ""}>About</Link></li>
                    <li><Link to="/projects" className={currentPage.pathname === "/projects" ? "acctive" : ""}>Projects</Link></li>
                    <li><button onClick={()=>openContact()} style={{backgroundColor:"transparent", border:"none"}}><img src="/img/E-mail.png" alt="email-icon" className="icon"/></button></li>
                    <li><a href="https://github.com/risa0110" alt="github-icon"><img src="/img/GitHub.png" alt="github-icon" className="icon"/></a></li>
                </ul>
                <p>2025 RISA HASEGAWA</p>
            </footer>
        </>
    )
}