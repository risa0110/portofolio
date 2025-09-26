import { useContext, useState } from "react"
import HandlerContext from "../Context/HandlerContext"
import axios from "axios";

export default function ContactCompo(){
    const {showContact,openContact} =useContext(HandlerContext);
    const BASEURL = "http://localhost/portfolio-backend/"
    const [name,setName] = useState("")
    const [email, setEmail] =useState("")
    const [msg,setMsg] =useState("")
    const handleSubmit=(e)=>{
        e.preventDefault();
        const formData = {name,email,msg};
        axios.post(BASEURL + 'api/contact.php',formData, {
        headers: {
            "Content-Type": "application/json"
        }
        })
        .then(response =>{
            console.log(formData,response.data)
            alert("Message sent!")
            setName("");
            setEmail("");
            setMsg("");
            openContact();
        })
        .catch(error=>{console.log(error)})
    }
    return(
        
        <>
            <div id="contact-form-container" className={showContact? "":"hidden"} >
                <div id="contact-form-content">
                    <h1>Contact Me</h1>
                    <div style={{display:"flex", flexDirection:"row-reverse"}}>
                        <button id="close-btn" onClick={()=>openContact()}>✖</button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} required/>
                        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                        <textarea placeholder="Write text." style={{height:"5rem"}} value={msg} onChange={(e)=>setMsg(e.target.value)} required/>
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}