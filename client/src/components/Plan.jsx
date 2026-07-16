import React from 'react'

const Plan = () => {
  /*
    The Plan component displays the pricing section of your app.
    It shows static plan cards for Free and Premium tiers.
    The layout centers the content and provides a headline, description, and the pricing table.
    Tailwind CSS classes are used for spacing, alignment, and responsive design.
  */
  return (
    <div className='max-w-2xl mx-auto z-20 my-30'>
      {/* Headline and description for the pricing section */}
      <div className='text-center'>
        <h2 className='text-slate-700 text-[42px] font-semibold'>Choose Your Plan</h2>
        <p className='text-gray-500 max-w-lg mx-auto'>
          Start for free and scale up as you grow. Find the perfect plan for your content creation needs.
        </p>
      </div>

      {/* Static plan cards, since Clerk payment UI is removed */}
      <div className='mt-14 grid gap-6 md:grid-cols-2'>
        <div className='p-6 rounded-3xl border border-gray-200 shadow-sm bg-white'>
          <h3 className='text-xl font-semibold mb-4'>Free</h3>
          <p className='text-gray-500 mb-6'>AI content generation with basic features and community access.</p>
          <ul className='space-y-3 text-sm text-gray-600'>
            <li>Generate articles</li>
            <li>Generate blog titles</li>
            <li>Generate images</li>
            <li>Community gallery access</li>
          </ul>
        </div>
        <div className='p-6 rounded-3xl border border-gray-200 shadow-sm bg-white'>
          <h3 className='text-xl font-semibold mb-4'>Premium</h3>
          <p className='text-gray-500 mb-6'>Unlock priority access, higher usage, and extra image tools.</p>
          <ul className='space-y-3 text-sm text-gray-600'>
            <li>Higher daily usage</li>
            <li>Faster generation</li>
            <li>Unlimited image creation</li>
            <li>Priority support</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Plan