import React, { useState, useEffect, useContext } from 'react'
//import {v4 as uuidv4} from 'uuid';
import RecipeList from './RecipeList'
import RecipeEdit from './RecipeEdit'

export const RecipeContext = React.createContext()

const LOCAL_STORAGE_KEY = 'cookingWithReact.recipes'

function App() {
  const [selectedRecipeId, setSelectedRecipeId] = useState()
  const [recipes, setRecipes] = useState(sampleRecipes)
  const selectedRecipe = recipes.find(recipe => recipe.id===selectedRecipeId)

  useEffect(() => {
    const recipeJson = localStorage.getItem(LOCAL_STORAGE_KEY)
    if(recipeJson!=null) setRecipes(JSON.parse(recipeJson))}, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(recipes))
  }, [recipes])

  const recipeContextValue = {
    handleRecipeAdd,
    handleRecipeSelect,
    handleRecipeChange,
    handleRecipeDelete
  }

  function handleRecipeSelect(id) {
    setSelectedRecipeId(id)
  }

  function handleRecipeAdd() {
    const newRecipe = {
      id: crypto.randomUUID(),
      name: "",
      cookTime: "",
      servings: "",
      instructions: "",
      ingredients:[{
        id:crypto.randomUUID(),
        name: "",
        amount: ""
      }]
    }
    setSelectedRecipeId(newRecipe.id)
    setRecipes([...recipes, newRecipe])
  }

  function handleRecipeChange(id, recipe) {
    const newRecipes = [...recipes]
    const index = newRecipes.findIndex(r=> r.id===id)
    newRecipes[index] = recipe
    setRecipes(newRecipes)
  }

  function handleRecipeDelete(id) {
    if(selectedRecipeId!=null && selectedRecipeId===id) {
      setSelectedRecipeId(undefined)
    }
    setRecipes(recipes.filter(recipe=>recipe.id!==id))
  }

  return ( 
    <RecipeContext.Provider value = {recipeContextValue} 
    >
      <div className='flex min-h-screen bg-blue-500'>
        <div className='w-1/2 border-r border-gray-900'>
          <RecipeList recipes={recipes}  />
        </div>

        <div className='w-1/2 p-4'>
          {selectedRecipe && <RecipeEdit recipe={selectedRecipe} />}  
        </div>

      </div>
    </RecipeContext.Provider>
  )
}

const sampleRecipes = [
  {
    id: 1,
    name: 'Chicken',
    cookTime: ' 1:45 ',
    servings:  1 ,
    instructions: ' 1. Put salt on chicken. \n2.Put chicken in fridge. \n3.Eat chicken',
    ingredients: [
      {
        id: 1,
        name: 'chicken ',
        amount: ' 2 Pounds'
      },
      {
        id: 2,
        name: ' salt ',
        amount: ' 2 Tbs'
      }
    ]
  },
  {
    id: 2,
    name: 'Fish',
    cookTime: ' 0:45 ',
    servings:   2 ,
    instructions:  ' 1.Put paprika on fish. \n2.Put fish in fridge. \n3.Eat fish',
    ingredients: [
      {
        id: 1,
        name: 'fish ',
        amount: ' 3 Pounds'
      },
      {
        id: 2,
        name: ' paprika ',
        amount: ' 3 Tbs'
      }
    ]
  }
]
export default App;

