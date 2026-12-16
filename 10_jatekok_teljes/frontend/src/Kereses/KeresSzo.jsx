
import { useState,useEffect } from "react"
import Cim from "../Cim"

const KeresSzo=({kivalasztott})=>{
    const [adatok,setAdatok]=useState([])
    const [tolt,setTolt]=useState(false)
    const [hiba,setHiba]=useState(false)

    const [szo,setSzo]=useState(0)

    const kereses=async ()=>{
        setHiba(false)
        try{
            let bemenet={
                "szo":szo
            }
            const response=await fetch(Cim+"/keresSzo",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(bemenet)
                })
            const data=await response.json()
            //alert(JSON.stringify(data))
            //console.log(data)
            if (response.ok)
                {
                    setAdatok(data)
                    setTolt(false)}
            else 
                {
                    setHiba(true)
                    setTolt(false)
                }
            }
        catch (error){
            console.log(error)
            setHiba(true)
        }
        
    }

    useEffect(()=>{
        
    },[])

    return (
        <div>
            <input 
                style={{width:300}}
                type="text" 
                placeholder="Add meg a keresendő szót"
                onChange={(e)=>setSzo(e.target.value)}
            />
            <br />
            <button onClick={kereses} className="btn btn-primary">Keresés</button>
             { hiba  ?

                <div>Hiba</div>
                
                : 
            <ul style={{textAlign:"left"}}>
                {adatok.map((elem,index)=>(
                    <li key={index} >     
                      Játék neve: {elem.jatek_nev} Játék ára: {elem.jatek_ar}
                    </li>
                ))}
           </ul>
            }
        </div>
    )
}
export default KeresSzo
