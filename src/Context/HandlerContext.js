import { createContext,useState } from "react";
const HandlerContext= createContext();

export function HandlerProvider({children}){
    const [showContact,setShowContact] = useState(false)
    const openContact=()=>{
        if(showContact===false){
            setShowContact(true)
        }else{
            setShowContact(false)
        }
    }
    return(
        <HandlerContext.Provider value={{openContact,showContact,setShowContact}}>
            {children}
        </HandlerContext.Provider>
    )
}

export default HandlerContext;

/*ここのフォームの表示ボタン処理うまく行ってないよ！*/