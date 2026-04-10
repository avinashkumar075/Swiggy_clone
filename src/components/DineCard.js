 

 export default function DineCard({RestData}){


 return(
    <div className="max-w-sm flex-none">

    <div className="relative">
        <img className="w-80 h-50  object-cover"src={"https://media-assets.swiggy.com/swiggy/image/upload/"+RestData?.info?.mediaFiles[0]?.url}></img>
        <p className="absolute bottom-2 left-2 bg-white px-2 py-1 rounded-md text-sm font-semibold  ">{RestData?.info?.name}</p>
        <p className="absolute bottom-2 right-2 bg-white px-2 py-1 rounded-md text-sm font-semibold  ">{RestData?.info?.rating?.value}</p>
        <div className="absolute bg-gradient-to-  from-black h-16"></div>





        </div>
    </div>
 )
}