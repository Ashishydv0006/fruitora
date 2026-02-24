import React from 'react'

const products = [
  {name:'Banana', desc:'Crisp, naturally sweet chips', priceRetail:'₹270/kg', priceWholesale:'₹220/kg'},
  {name:'Mango', desc:'Tangy mango slices', priceRetail:'₹500/kg', priceWholesale:'₹450/kg'},
  {name:'Pineapple', desc:'Tropical rings and cubes', priceRetail:'₹450/kg', priceWholesale:'₹380/kg'},
  {name:'Apple', desc:'Light, tart apple slices', priceRetail:'₹1250/kg', priceWholesale:'₹1100/kg'},
  {name:'Strawberry', desc:'Premium dried strawberries', priceRetail:'₹2500/kg', priceWholesale:'₹2200/kg'}
]

export default function Products(){
  return (
    <section id='products' className='mb-12'>
      <h2 className='text-3xl font-bold text-deep-green mb-6'>Product Portfolio</h2>
      <div className='grid md:grid-cols-3 gap-6'>
        {products.map(p=> (
          <div key={p.name} className='bg-white p-5 rounded-lg shadow'>
            <h3 className='font-semibold text-lg'>{p.name}</h3>
            <p className='text-sm text-gray-600'>{p.desc}</p>
            <div className='mt-3 text-sm'>
              <div>Retail: <strong>{p.priceRetail}</strong></div>
              <div>Wholesale: <strong>{p.priceWholesale}</strong></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
