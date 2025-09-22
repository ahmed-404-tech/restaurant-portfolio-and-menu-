import React from 'react'
import { Link } from 'react-router-dom'

function CategoryCard({ img, title, desc, slug }) {
  return (
    <div className='bg-bg-200 h-[76vh] min-w-[400px] rounded-3xl p-8 overflow-hidden snap-center relative'>
      <div className='flex flex-col gap-2'>
        <h2 className='text-6xl text-text font-bold uppercase'>{title}</h2>
        <p className='text-3xl text-text-200'>{desc}</p>
      </div>

        <div className='absolute -bottom-20 -right-20'>
            <img src={`/categories/${img}.png`} alt="" className='w-96'/>
        </div>
    </div>
  )
}

export default CategoryCard
