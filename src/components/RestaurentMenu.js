 import { useEffect, useState } from "react";
import {useparams} from "react-router";  
 
 
 export default function RestaurentMenu(){
    let {id} = useparams();
    console.log(id);

        const [RestData, setRestData] = useState(null);

    useffect(()=>{

        async function fetchdata(){

            const proxyserver = "https://cors-anywhere.herokuapp.com/";
            const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            const response = await fetch(proxyserver + swiggyAPI);
            const data = await response.json();
            setRestData(data);
        }


        fetchData ();
    },[])

    console.log(RestData);
    return(
        <h1></h1>

    )



 }