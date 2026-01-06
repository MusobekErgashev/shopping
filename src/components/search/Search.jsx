import { Link } from 'react-router-dom'

const Search = ({ Cards, search, isDark }) => {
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

    const filteredCards = Cards.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className='pt-5 flex flex-col gap-5 min-h-screen'>
            <div className="flex gap-8 items-center">
                <Link to="/" className={`text-[20px] border font-medium px-4 rounded w-max ${isDark ? 'text-white border-white' : 'text-green-900 border-green-900'}`}>Ortga</Link>
                {search ? <h1 className={`text-[26px] font-medium ${isDark ? 'text-white' : 'text-green-900'}`}>"{search}" qidiruvi bo'yicha natijalar: {filteredCards.length} ta</h1> : ''}
            </div>

            <div className={filteredCards.length ? 'grid grid-cols-5 gap-4' : ""}>
                {filteredCards.length > 0 ? (
                    filteredCards.map(item => (
                        <div className="rounded w-58 shadow bg-white" key={item.id}>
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
                    ))
                ) : (
                    <div className='flex flex-col items-center w-full text-[20px] opacity-75 mt-25'>
                        <p className={isDark ? 'text-white' : 'text-black'}>Afsuski hech narsa topilmadi</p>    
                    </div>
                )}
            </div>
        </div>
    )
}

export default Search