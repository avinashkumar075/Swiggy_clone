 import FoodCard from "./FoodCard"
 import { imageGridCards } from   "../Utils/FoodData"
 
 
 
 function FoodOption(){


    return  (

        <>
        <div className="w-[80%] container ms-auto flex flex-wrap mt-20 gap-3">
            {
                imageGridCards.map((foodData)=>
                <FoodCard key={foodData.id} foodData={foodData} ></FoodCard>)        
         }
        </div>
        </>
    )
 }

 export default FoodOption;