import { Link, useLocation } from "react-router-dom"
import { useContext } from "react";
import React from "react"
import HandlerContext from "../Context/HandlerContext";
export default function HeaderCompo() {
    const currentPage = useLocation()
    const { openContact } = useContext(HandlerContext);
    return (
        <>
            <header>
                <nav>
                    <ul>
                        <li><Link to="/"><h4>Risa.H</h4></Link></li>
                        <li><Link to="/" className={currentPage.pathname==="/"?"acctive":""}>Home</Link></li>
                        <li><Link to="/about" className={currentPage.pathname==="/about"?"acctive":""}>About</Link></li>
                        <li><Link to="/projects" className={currentPage.pathname==="/projects"?"acctive":""}>Projects</Link></li>
                    </ul>
                </nav>
                <nav>
                    <ul>
                        <li><button onClick={()=>openContact()} style={{backgroundColor:"transparent", border:"none"}}><img src="/img/E-mail.png" alt="email-icon"/></button></li>
                        <li><a href="https://github.com/risa0110"><img src="/img/GitHub.png" alt="github-icon" className="icon"/></a></li>
                        <li><a href="/img/resume.pdf" target="_blank"><img src="/img/download.svg" alt="download-icon" className="icon"/></a></li>
                    </ul>
                </nav>
            </header>
        </>
    )
}