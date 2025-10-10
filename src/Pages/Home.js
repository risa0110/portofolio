import { useContext } from "react";
import ProjectsCompo from "../Components/ProjectsCompo";
import HandlerContext from "../Context/HandlerContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const { openContact } = useContext(HandlerContext);
    const navigate = useNavigate();
    return (
        <>
            <section id="top-image">
                <div>
                    <div><img src="/img/mypic-1.png" alt="my_picture" style={{height:"30rem",width:"21rem"}}/></div>
                    <div>
                        <div id="top-page-content">
                            <div><h1>PORTFOLIO</h1></div>
                            <div><h1>Hello<br />I'm Risa, <br /> Web Developer</h1></div>
                            <button onClick={()=>openContact()} className="btn">Get in touch →</button>
                        </div>
                        <div><img id="scroll-img" src="/img/scrolldown.png" alt="scroll_down"/></div>
                    </div>
                </div>
            </section>
            <section id="about" className="container">
                <div>
                    <h1>ABOUT</h1>
                    <p>Hi! I’m Risa, from Kanagawa in Japan. <br/>
                        I’m currently studying Media at Tokyo University of Technology. <br/>
                        I did a  six-month full-stack Web development course in Vancouver, Canada. <br/>
                        Check out my About-page to know more about me!</p>
                    <button onClick={()=>{navigate("/about"); window.scrollTo(0, 0);}}  className="btn">VIEW MORE →</button>
                </div>
                <div>
                    <img id="mypic-2" src="/img/mypic-2.svg" alt="my_picture" loading="lazy"></img>
                </div>
            </section>
            <section id="skills" className="container">
                <h1>SKILLS AND TOOLS</h1>
                <div id="skills-content">
                    <div id="skills-img">
                        <div>
                            <img src="/img/figma.svg" alt="figma-icon" loading="lazy"></img>
                            <img src="/img/vscode.svg" alt="vscode-icon" loading="lazy"></img>
                            <img src="/img/gitbash.svg" alt="gitbash-icon" loading="lazy"></img>
                            <img src="/img/github.svg" alt="github-icon" loading="lazy"></img>
                        </div>
                        <div>
                            <img src="/img/html_css_js.svg" alt="html-icon" loading="lazy"></img>
                            <img src="/img/php.svg" alt="php-icon" loading="lazy"></img>
                            <img src="/img/python.svg" alt="python-icon" loading="lazy"></img>
                        </div>
                        <div>
                            <img src="/img/react.svg" alt="react-icon" loading="lazy"></img>
                            <img src="/img/django.svg" alt="django-icon" loading="lazy"></img>
                            <img src="/img/mysql.svg" alt="mysql-icon" loading="lazy"></img>
                            <img src="/img/phpmyadmin.svg" alt="phpmyadmin-icon" loading="lazy"></img>
                        </div>
                    </div>
                    <div>
                        <p>I learned the basics of HTML, CSS, and JavaScript at university, and during my study abroad I expanded my skills to include React, PHP, Python, and more.<br/>
                        <br/>
                            I have a well-rounded set of front-end and back-end skills needed to build modern websites.</p>
                    </div>
                </div>
            </section>
            <section id="projects" className="container">
                <ProjectsCompo />
            </section>
            
        </>
    )
}

/*imgのfetchを結局してこないとだから、こいつらaboutとかもcompoにすべきか？
ってのと、どこにimg保存しておこう....*/