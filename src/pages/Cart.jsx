import React, { useState } from 'react'

const Cart = ({Cards, isDark}) => {
  const [productCounter, setProductCounter] = useState(1)


  if (!Cards) {
    return <div className='w-full mt-7 flex justify-center'>Loading...</div>;
  }

  function deleteFn(id) {
    fetch(`https://695cf4cb79f2f34749d6795e.mockapi.io/shopping/cart/${id}`, {
      method: 'DELETE'
    })
      .then(() => {
        Cards(prev => prev.filter(item => item.id !== id))
      })
  }

  return (
    <div className='flex flex-col gap-5 pb-5 min-h-screen'>
        <h1 className={`text-[26px] pt-5 font-medium ${isDark ? 'text-white' : 'text-green-900'}`}>Savatdagi maxsulotlar <span className='bg-red-700 text-white px-3'>{Cards.length} ta</span></h1>

      {
        Cards.map((item) => {
          return (
            <div key={item.id} className="w-full shadow p-4 border-2 border-green-600 rounded flex gap-5">
              <img className='rounded w-60 h-70 object-cover' src={item.image} alt="" />

              <div className='w-full max-w-150 flex flex-col gap-2'>
                <h2 className={`opacity-75 ${isDark ? 'text-white' : 'text-black'}`}>- {item.category}</h2>
                <h1 className={`text-[22px] font-medium ${isDark ? 'text-white' : 'text-black'}`}>{item.title}</h1>
                <p className={`text-[14px] opacity-70 ${isDark ? 'text-white' : 'text-black'}`}>{item.description}</p>
                <h3 className={`text-[18px] ${isDark ? 'text-white' : 'text-black'}`}>Narxi: ${item.price}</h3>
              </div>

              <div className="ml-auto w-80 flex flex-col justify-end gap-2">
                <h1 className={`text-[30px] font-medium ${isDark ? 'text-white' : 'text-green-900'}`}>Jami: ${item.price * productCounter}</h1>

                <div className={`flex gap-2 border-2 rounded items-center w-max ${isDark ? 'border-white' : 'border-green-600'}`}>
                  <span className={`px-8 text-green-900 rounded cursor-pointer text-[22px] ${isDark ? 'text-white' : 'text-green-900'}`} onClick={() => setProductCounter((prev) => prev - 1)}>-</span>
                  <h1 className={`text-[16px] text-green-900 ${isDark ? 'text-white' : 'text-green-900'}`}>{productCounter}</h1>
                  <span className={`px-8 text-green-900 rounded cursor-pointer text-[22px] ${isDark ? 'text-white' : 'text-green-900'}`} onClick={() => setProductCounter((prev) => prev + 1)}>+</span>
                </div>

                <div className="w-full flex flex-col gap-1 mt-4">
                  <button onClick={() => deleteFn(item.id)} className='px-8 bg-red-700 text-white text-[18px] py-1.5 rounded w-full cursor-pointer hover:opacity-80 transition'>O'chirish</button>
                  <button className='px-8 bg-green-600 text-white text-[18px] py-1.5 rounded w-full cursor-pointer hover:opacity-80 transition'>Rasmiylashtirish</button>
                </div>
              </div>
            </div>
          )
        })
      }

    </div>
  )
}

export default Cart