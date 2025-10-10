export default function About(){
    return(
        <>
        <section id="aboutPage">
            <section className="container" id="my-intro">
                <section>
                    <div>
                        <h2>RISA</h2>
                        <p>Hi! I’m Risa, from Kanagawa in Japan.<br/>
                            I’m currently studying Media at Tokyo University of Technology. <br/>
                            I took a year off before my fourth year to study abroad in Vancouver, Canada. I spent two months at a language school improving my English, then moved on to a college where I did a six-month full-stack Web Development course.<br/>
                            <br/>
                            In my free time, I love watching anime and dramas, checking out new cafes, and hanging out with my dog.
                        </p>
                    </div>
                    <div>
                        <div><img src="img/tut.svg" alt=""/></div>
                        <div><img src="img/canada.svg" alt=""/></div>
                        <div><img src="img/tamwood.svg" alt=""/></div>
                    </div>
                </section>
                <a className="btn" href="/img/resume.pdf" target="_blank" style={{padding:"0.8rem 2rem"}}>GET MY RESUME HERE</a>
            </section>
            <section className="container" id="aboutme-sec" >
                <section>
                    <details>
                        <summary><h3>BIOGRAPHY</h3></summary>
                        <div>
                            <p>・Graduated from Kantogakuin-Mutuura High School in March 2022</p>
                            <p>・Entered Tokyo University of Technology, Faculty of Media in April 2022</p>
                            <p>・Participated 5days Team Development Course Internship at NIFTY Corporation in August 2024.</p>
                            <p><a href="/projects/#internProject">→My project GitHub page</a></p>
                            <p>・Participated 2days Internship program at HAKUHODO i-studio Inc. in September 2024</p>
                            <p>・Studied abroad in Vancouver, Canada.</p>
                                <p>-Entered ILAC in Feburuary 2025. Graduated in April 2025.</p>
                                <p>-Entered Tamwood International College in April 2025.</p>
                                <p>-Expected to graduate from Tamwood International College in October 2025.</p>
                                        <p>→Studied about Full-Stack Web Development at Tamwood</p>
                            <p>・Expected to graduate from Tokyo University of Technology in March 2027.</p>
                        </div>
                    </details>
                </section>
                <section>
                    <details>
                        <summary><h3>TOOLS</h3></summary>
                        <div>
                            <p>・Languages</p>
                            <p>HTML, CSS, JavaScript, </p>
                            <p>PHP, Python (Beginner/Basic, studied for 1 month each.) <a href="/projects/#phpProject">→Look my projects</a></p>
                            <p>・Frameworks</p>
                            <p>React,Django (Beginner/Basic, studied for 1 month each.) <a href="/projects/#reactProject">→Look my projects</a></p>
                            <p>・Design Tools</p>
                                <p>Figma</p>
                            <p>・Development Tools</p>
                                <p>VSCode, GitBash, GitHub <a href="https://github.com/risa0110">→Go to my GitHub Page</a></p>
                            <p>・Databases</p>
                                <p>phpMyAdmin(Basic Knowledge)</p>
                        </div>
                    </details>
                </section>
                <section>
                    <details>
                        <summary><h3>CERTIFICATE</h3></summary>
                        <div>
                            <p>・TOEIC 690</p>
                            <p>・duolingo 95</p>
                            <p>・EIKEN Grade 2</p>
                        </div>
                    </details>
                </section>
            </section>
            
        </section>
        </>
    )
}