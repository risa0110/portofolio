import { useState, useEffect } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function ProjectsCompo() {
    const BASEURL = "http://localhost/portfolio-backend/"
    const [projects, setProjects] = useState([]);
    const [currentIdx,setCurrentIdx] = useState(0);
    const [prevBtn,setPrevBtn]=useState();
    const [nextBtn,setNextBtn]=useState();
    const navigate = useNavigate();
    useEffect(() => {
        axios.get(BASEURL + 'api/api.php')
            .then(response => {
                setProjects(response.data.filter(p=>p.post_status === 'Home'));
            })
            .catch(error => { console.log(error) })
    }, [])
    useEffect(()=>{
      const delay=5000
      const interval= setInterval(()=>{
        setCurrentIdx((prev)=>(prev+1)%projects.length);
      },delay);
      return ()=>clearInterval(interval)
    },[projects.length])

    const BtnHandler = (move)=>{
        if (move === 'prev'){
            setCurrentIdx((prev)=>(prev-1+projects.length)%projects.length)
        }
        else{
            setCurrentIdx((prev)=>(prev+1)%projects.length)
        }
    }

    return (
        <>
            <h1>PROJECTS</h1>
            <div>
                <div id="slider-section">
                    <div >
                        <div id="slider-content">
                            {projects.map((p)=>(
                            <div id={p.id} className="slide-images"
                                style={{transform:`translateX(-${currentIdx *800}px)`,opacity:"0.5"}}>
                                <img src={BASEURL + 'uploads/' + p.img_url} alt={p.title}/>
                            </div>
                            ))}
                        </div>
                        <div className="slide-contents">
                            {projects.map((p,idx)=>(
                                idx === currentIdx && (
                                <>
                                    <div id={p.id} style={{justifyContent:"center"}}>
                                        <h2>{p.title}</h2>
                                    </div>
                                    <div style={{justifyContent:"center"}}>
                                        <p>{p.summary}</p>
                                    </div>
                                    <p style={{textAlign:"center"}}>{p.tools}</p>
                                </>
                            )))}
                            <p></p>
                            <p></p>
                        </div>
                        <div id="slide-inner-cursol">
                            <button onClick={()=>BtnHandler('prev')}><img src="/img/arrow.png" alt="arrow-img" className="icon" style={{transform:"scale(-1,1)"}}></img></button>
                            <button onClick={()=>BtnHandler('next')}><img src="/img/arrow.png" alt="arrow-img" className="icon"></img></button>
                        </div>
                    </div>
                    <div id="slide-cursol-bar">
                        {projects.map((p,idx)=>(
                            <div id={p.id} className={idx===currentIdx? "acctive":""}></div>
                        ))}
                    </div>
                </div>
                <div id="project-btn">
                    <button className="btn" onClick={()=>{navigate("/projects"); window.scrollTo(0, 0);}}>VIEW MORE</button>
                </div>

            </div>
        </>
    )
}