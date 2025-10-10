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
                    <div style={{position:"relative"}}>
                        <div id="slider-images-container">
                            {projects.map((p)=>(
                            <div id={p.id} className="slide-images"
                                style={{transform:`translateX(-${currentIdx *50}rem)`}}>
                                <img src={BASEURL + 'uploads/' + p.img_url} alt={p.title}/>
                            </div>
                            ))}
                        </div>
                        <div className="slider-texts-container">
                            {projects.map((p,idx)=>(
                                idx === currentIdx && (
                                <>
                                    <div id={p.id}>
                                        <h2>{p.title}</h2>
                                    </div>
                                    <div>
                                        <p>{p.summary}</p>
                                    </div>
                                    <p className="tool-name">{p.tools}</p>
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