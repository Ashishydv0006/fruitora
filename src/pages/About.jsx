import React from 'react'

export default function About(){
  return (
    <section id='about' className='mb-12'>
      <h2 className='text-3xl font-bold text-deep-green mb-4'>About Fruitora</h2>
      <p className='text-gray-700 mb-3'>Fruitora started as a small dehydration unit focusing on quality and traceability. We source fruits directly from farmers and follow strict hygiene and quality checks.</p>
      <h3 className='font-semibold text-deep-green mt-4 mb-2'>How we sell</h3>
      <ul className='list-disc ml-6 text-gray-700'>
        <li>Direct online retail</li>
        <li>Partnerships with marketing companies</li>
        <li>Bulk supply to exporters and retailers</li>
      </ul>
    </section>
  )
}
