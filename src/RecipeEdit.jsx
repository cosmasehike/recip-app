import React, { useContext } from 'react'
import RecipeIngredientEdit from './RecipeIngredientEdit'
import { RecipeContext } from './App'
//import Ingredient from './Ingredient'


export default function RecipeEdit({ recipe }) {

  const {handleRecipeChange, handleRecipeSelect} = useContext(RecipeContext)

function handleChange(changes) {
  handleRecipeChange(recipe.id, {...recipe, ...changes})
}

function handleIngredientChange(id, ingredient) {
  const newIngredients = [...recipe.ingredients]
  const index = newIngredients.findIndex(i => i.id===id)
  newIngredients[index] = ingredient 
  handleChange({ingredients:newIngredients})
}

function handleIngredientAdd() {
  const newIngredient = {
    id:crypto.randomUUID(),
    name: "",
    amount: ""
  }
  handleChange({ingredients:[...recipe.ingredients, newIngredient]})
}

function handleIngredientDelete(id) {
  handleChange({ingredients:recipe.ingredients.filter(i=>i.id!==id)})
}
  return (
    <div className='bg-blue-500 p-6 min-h-screen text-white'>
      <div>
        <button onClick={() => handleRecipeSelect(undefined)}>&times;</button>
      </div>

      <div className='grid gap-4'>
        <div className='flex flex-col'>
          <label htmlFor='name'>Name</label>
        <input 
          type='text' className='border p-2 rounded bg-white text-black'
          id='name'
          name='name'
          value={recipe.name}
          onChange={e => handleChange({name:e.target.value})}
        />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='cookTime'>CookTime</label>
        <input 
          type='text' className='border p-2 rounded bg-white text-black'
          id='cookTime'
          name='cookTime'
          value={recipe.cookTime}
          onChange={e => handleChange({cookTime:e.target.value})}
        />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='servings'>Servings</label>
        <input 
          type='number' className='border p-2 rounded bg-white text-black'
          id='servings'
          name='servings'
          value={recipe.servings}
          onChange={e => handleChange({servings:parseInt(e.target.value || '')})}
        />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='instructions'>Instructions</label>
        <textarea className='border p-2 rounded bg-white text-black'
          id='instructions'
          name='instructions'
          value={recipe.instructions}
          onChange={e => handleChange({instructions:e.target.value})}
        />
        </div>

        <br />

        <label>Ingredients</label>
        <div>
          <div>Name</div>
          <div>Amount</div>
          <div></div>
          {recipe.ingredients.map(ingredient => (
            <RecipeIngredientEdit key ={ingredient.id}
            handleIngredientChange = {handleIngredientChange}
            handleIngredientDelete = {handleIngredientDelete}
              ingredient={ingredient}
            />
          ))}
        </div>

        <div>
          <button className='bg-red-500 rounded-full p-1' 
           onClick={() => handleIngredientAdd()}>Add Ingredient</button>
        </div>

      </div>

      
    </div>
  )
}
