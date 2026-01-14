import { useEffect, useState } from "react"
import { FoodItem } from "./FoodItem"

export const FoodItems = () => {
  const [restaurantCards, setRestaurentCards] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const dataFetch = await fetch('https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING')
      const jsonData = await dataFetch.json()
      setRestaurentCards(jsonData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
      // console.log(jsonData.data.cards[4].card.card.gridElements.infoWithStyle.restaurants[0].info.name) ;
    };
    fetchData()
  }, [])
  // console.log(restaurantCards);
  
  return (
    <>
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {
            restaurantCards.map((cardsData) => {
              return <FoodItem key={cardsData?.info?.id} resData={cardsData?.info} />
            })
          }
        </div>

      </div>
      
    </>
   
  )
}

// export const CardDetails = (props) => {
//   // const {resData} = props
//   const { resData } = props
  
//   return (
//     <>
      
//       <h2> {resData.name}</h2>
//     </>
//   )
// }
