
import { useState,useEffect } from "react"
import Cim from "../Cim"

const KeresAr=({kivalasztott})=>{
    const [adatok,setAdatok]=useState([])
    const [tolt,setTolt]=useState(false)
    const [hiba,setHiba]=useState(false)

    const [maxAr,setmaxAr]=useState(0)

    const kereses=async ()=>{
        try{
            let bemenet={
                "maxAr":maxAr
            }
            const response=await fetch(Cim+"/keresAr",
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

    if (tolt)
        return (
            <div style={{textAlign:"center"}}>Adatok betöltése folyamatban...</div>
                )
    else if (hiba)
        return (
            <div>Hiba</div>
                )       
    
    else return (
        <div>
            <input 
                type="text" 
                placeholder="Add meg a max árat"
                onChange={(e)=>setmaxAr(e.target.value)}
            />
            <br />
            <button onClick={kereses} className="btn btn-primary">Keresés</button>

            <ul style={{textAlign:"left"}}>
                {adatok.map((elem,index)=>(
                    <li key={index} >     
                      Játék neve: {elem.jatek_nev} Játék ára: {elem.jatek_ar}
                    </li>
                ))}
           </ul>
        </div>
    )
}
export default KeresAr
