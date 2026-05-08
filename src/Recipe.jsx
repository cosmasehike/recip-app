import React, { useContext } from "react"
import IngredientList from "./IngredientList"
import { RecipeContext } from "./App"

export default function Recipe(props) {

  const {handleRecipeSelect, handleRecipeDelete} = useContext(RecipeContext)

  const {
    id,
    name,
    cookTime,
    servings,
    instructions,
    ingredients
  } = props

  return (
    <div className="text-white">
      <div>
      <h3 className="text-2xl text-black font-black m-1 ">{name}</h3>
      <div>
        <button onClick={()=> handleRecipeSelect(id)}
        className="bg-blue-900 hover:animate-pulse text-yellow-600 text-lg m-0  p-2 rounded-2xl">Edit</button>
        <button onClick={()=> handleRecipeDelete(id)}
        className="bg-red-900 hover:animate-spin text-lg text-white p-2 rounded-2xl">Delete</button>
      </div>
        
      </div>

      <div>
      <span className="text-xl font-bold">cookTime:{cookTime}</span>
      </div>

      <div>
        <span className="text-xl font-bold">Servings:</span>
        <span className="text-xl">{servings}</span>
      </div>

      <div>
        <span className="text-2xl font-bold">Instructions:</span>
        <span className="text-xl">{instructions}</span>
      </div>

      <span className="text-2xl font-bold">Ingredients:</span>
      <div className="text-xl">
        <IngredientList ingredients={ingredients}/>
      </div>

      </div>
      

    
  )
}