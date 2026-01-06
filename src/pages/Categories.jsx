import React, { useState } from 'react'

const Categories = ({ Cards, isDark }) => {
  const [category, setCategory] = useState("men's clothing")

  const uniqueCategories = [...new Set(Cards.map(item => item.category))]
  const categoriedCards = Cards.filter((item) => item.category == category)

  function addToCartFn(item) {
    const payload = {
      price: item.price,
      title: item.title,
      category: item.category,
      description: item.description,
      image: item.image,
      id: item.id,
    }

    fetch('https://695cf4cb79f2f34749d6795e.mockapi.io/shopping/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(response => response.json())
      .then(alert("Maxsulot savatga qo'shildi"));
  }

  return (
    <div className='flex min-h-screen'>
      <div className="w-full max-w-53 flex flex-col gap-1">
        <h1 className={`text-[20px] mb-3 font-medium ${isDark ? 'text-white' : 'text-green-600'}`}>Categories</h1>
        {
          uniqueCategories.map((item, index) => {
            return (
              <p key={index} onClick={() => setCategory(item)} className={`text-[16px] ${isDark ? 'text-white' : 'text-green-600'} cursor-pointer w-max capitalize transition ${category === item ? 'text-green-600 font-semibold opacity-100' : 'text-black opacity-65'}`}>{item}</p>
            )
          })
        }
      </div>

      <div className="w-full border-l border-l-green-600 px-5 flex flex-col gap-3">
        <h1 className={`text-[20px] mb-3 capitalize font-medium ${isDark ? 'text-white' : 'text-green-900'}`}>{category}</h1>

        <div className="grid grid-cols-4 gap-4">
          {
            categoriedCards.map((item, index) => {
              return (
                <div className="rounded w-58 shadow bg-white" key={index}>
                  <img className='w-full h-60 rounded-2xl object-cover' src={item.image} alt="" />
                  <div className="p-4 text-green-900 flex flex-col gap-3">
                    <div className='flex flex-col gap-2'>
                      <h3 className="font-medium text-[16px]">${item.price}</h3>
                      <h1 className="text-[14px] font-semibold h-20 overflow-hidden">{item.title}</h1>
                    </div>

                    <div className="flex items-center gap-1">
                      <img src="https://img.icons8.com/fluency/48/star--v1.png" className='w-4.5 h-full' alt="" />
                      <p className="text-[14px]">{item.rating.rate} ({item.rating.count}ta sharhlar)</p>
                    </div>

                    <button onClick={() => addToCartFn(item)} className='bg-green-900 cursor-pointer text-white w-full py-2 px-4 rounded'>add to cart</button>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Categories