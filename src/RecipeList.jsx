import React from 'react'
import Recipe from './Recipe'
import { RecipeContext } from './App'
import { useContext } from 'react'

export default function RecipeList({ recipes }) {

  const {handleRecipeAdd} = useContext(RecipeContext)

  const recipeElements = recipes.map(recipe => {
    return <Recipe key={recipe.id} {...recipe}/>
  })
  
  
  return (
    <>
  
    <div className='bg-green-900'>
      {recipeElements}
    </div>

    <button 
    className='self-center rounded-full bg-amber-950 p-2 '
    onClick={handleRecipeAdd} >Add Recipe</button>
    </>
  )
}
