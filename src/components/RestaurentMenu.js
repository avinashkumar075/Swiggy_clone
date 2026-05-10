 import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function RestaurentMenu() {
  const { id } = useParams();
  const [restData, setRestData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const proxyServer = "https://cors-anywhere.herokuapp.com/";
      const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
      const response = await fetch(proxyServer + swiggyAPI);
      const data = await response.json();
      setRestData(data);
    }

    if (id) {
      fetchData();
    }
  }, [id]);

  console.log(id, restData);

  return <h1>Restaurant Menu</h1>;
}
