import { Link } from "react-router-dom";

export default function RestCard({restInfo}){
   
    
    return (
      <Link to={"/city/delhi/"+restInfo?.info?.id}>
        <div className="max-w-[280px] mb-2 transform transition duration-200 hover:scale-95 h-auto  border-gray-300 p-3">
       
     <img className="w-70 h-45 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restInfo.info.cloudinaryImageId}></img>
   <div className="w-[95%] mx-auto mt-2">
    <div className="font-bold text-xl">{restInfo?.info?.name}</div>
    <div className="flex items-center gap-2"></div>
         <div>
          <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="15"
        viewBox="0 0 24 24"
        fill="green"
      >
        <path d="M12 2l2.9 6.9 7.6.6-5.7 4.9 1.8 7.4L12 17.8 5.4 21.8l1.8-7.4L1.5 9.5l7.6-.6L12 2z"/>
      </svg>

    

   <span className="text-lg">{restInfo?.info?.avgRating} </span>
   <span className="text-lg">{restInfo?.info?.sla?.slaString} </span>
   </div>

   <div className="text-gray-600 text-x mt-1 h-6 overflow-hidden">{restInfo?.info?.cuisines?.join(", ")}</div>
   </div>
    </div>
    </Link>
    )

}