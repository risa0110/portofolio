import { useState,useEffect } from "react"
import axios from "axios";

export default function Projects(){
    const BASEURL = "http://localhost/portfolio-backend/"
    const [projects, setProjects] = useState([]);
    useEffect(() => {
        axios.get(BASEURL + 'api/api.php')
            .then(response => {
                setProjects(response.data);
            })
            .catch(error => { console.log(error) })
    }, [])
    return(
        <>
        <div id="projectPage">
            <h1 style={{textAlign:"center", marginTop:"7rem"}}>PROJECTS</h1>
            <div>
            {projects.map((p,idx)=>(
                idx % 2 !== 0 ?(
                    <>
                    <div className="projects">
                        <div>
                            <h3 style={{textAlign:"center"}}>{p.title}</h3>
                            <ul>
                            {p.description.split("・").map((d,idx)=>
                                d.trim() && <li><p>{d.trim()}</p></li>
                            )}
                            </ul>
                        </div>
                        <img src={BASEURL + 'uploads/' + p.img_url} alt={p.title}/>
                        </div>
                    </>
                ):(
                   <>
                    <div className="projects">
                        <img src={BASEURL + 'uploads/' + p.img_url} alt={p.title}/>
                        <div>
                            <h3 style={{textAlign:"center"}}>{p.title}</h3>
                            <ul>
                            {p.description.split("・").map((d,idx)=>
                                d.trim() && <li><p>{d.trim()}</p></li>
                            )}
                            </ul>
                        </div>
                    </div>
                    </> 
                )
            ))}
            </div>
        </div>
        <div id="reactProject">

        </div>
        </>
    )
}