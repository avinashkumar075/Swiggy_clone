import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurent() {
    const [RestData, setRestData] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                // Use your local proxy server (server.js) which runs on port 5000
                const response = await fetch("http://localhost:5000/api/restaurants");
                if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);

                const data = await response.json();

                // Defensive access in case Swiggy response shape changes
                const restaurants =
                    data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [];

                if (!restaurants.length) {
                    console.warn("Restaurants list empty or response shape changed", data);
                }

                setRestData(restaurants);
            } catch (error) {
                const safeError = typeof error === "object" && error !== null ? error.message ?? JSON.stringify(error) : String(error);
                console.error("Error fetching restaurants:", safeError);
            }
        }

        fetchData();
    }, []);

    //shimmer effect 

    if(RestData.length ==0)
        return <Shimmer></Shimmer>
    return (
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            {RestData.map((restInfo) => (
                <RestCard key={restInfo?.info?.id ?? Math.random()} restInfo={restInfo}></RestCard>
            ))}
        </div>
    );
}