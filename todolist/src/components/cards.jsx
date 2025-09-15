import { useEffect, useState } from "react";
import Card from "./card";
import Dark from "./dark";


export default function Cards(){

    const [cards, setCards] = useState();

    useEffect(()=>{

        fetch('https://verbose-space-broccoli-r4r4r66r9prvcpjqq-3000.app.github.dev/users')
        .then(res=>res.json())
        .then(data=>setCards(data))
        .catch(err=>console.log(err))
    },[])

    return(
        <div className="dark:bg-black py-5 flex flex-col items-center gap-y-6 max-w-[1400px] border mx-auto">

            <Dark/>

           <div className="gap-2 justify-center flex">
            <Card name={cards == undefined ? 'Lodding...' :cards[0].name }/>
            <Card name={cards == undefined ? 'Lodding...' :cards[1].name }/>
            <Card name={cards == undefined ? 'Lodding...' :cards[2].name }/>
            <Card name={cards == undefined ? 'Lodding...' :cards[3].name }/>
            
           </div>
        </div>
    )
}