import React from 'react'

export default function RecipeIngredientEdit(props) {

  const {
        ingredient, 
        handleIngredientChange,
        handleIngredientDelete
    } = props



function handleChange(changes) {

  handleIngredientChange(ingredient.id, {...ingredient, ...changes })

}
  return (
    <>
      <div className='flex flex-col'>
        <input
          type='text' className='border p-2 rounded bg-white text-black'
          value={ingredient.name}
          onChange={(e) => handleChange({name: e.target.value})} 

        />
      </div>

      <div className='flex flex-col'>
        <input
          type='text' className='border p-2 rounded bg-white text-black'
          value={ingredient.amount}
          onChange={(e) => handleChange({amount: e.target.value})} 

        />
      </div>

      <button onClick={() => handleIngredientDelete(ingredient.id)}>&times;</button>
    </>
    
  )
}
