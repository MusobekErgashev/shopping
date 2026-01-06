const AllProducts = ({Cards, isDark}) => {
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
      .then(data => console.log(data));
  }

  return (
    <div className="flex flex-col gap-5">
      <h1 className={`text-[26px] pt-5 font-medium ${isDark ? 'text-white' : 'text-green-900'}`}>Barcha mahsulotlar</h1>

      <div className='grid grid-cols-5 gap-4'>
        {
          Cards.map((item, index) => {
            return (
              <div className="rounded w-58 shadow bg-white" key={index}>
                <img className='w-full h-60 rounded-2xl object-cover' src={item.image} alt="" />
                <div className="p-4 text-green-900 flex flex-col gap-3">
                  <div className='flex flex-col gap-2'>
                    <h3 className="font-medium text-[16px]">${item.price}</h3>
                    <h1 className="text-[14px] font-semibold h-20 overflow-hidden">{item.title}</h1>
                  </div>

                  {/* <p className="text-[14px] overflow-hidden h-10.5">{item.description}</p> */}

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
  )
}

export default AllProducts