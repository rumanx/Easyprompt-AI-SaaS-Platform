import React from 'react'
import { Check } from 'lucide-react'

const freeFeatures = [
  'Generate articles',
  'Generate blog titles',
  'Generate images',
  'Community gallery access',
]

const premiumFeatures = [
  'Higher daily usage',
  'Faster generation',
  'Unlimited image creation',
  'Priority support',
  'Background removal',
  'Resume review',
]

const Plan = () => {
  return (
    <div className='max-w-3xl mx-auto z-20 my-16 sm:my-24 px-4'>
      <div className='text-center'>
        <h2 className='text-slate-700 text-3xl sm:text-[42px] font-semibold'>Choose Your Plan</h2>
        <p className='text-gray-500 max-w-lg mx-auto'>
          Start for free and scale up as you grow. Find the perfect plan for your content creation needs.
        </p>
      </div>

      <div className='mt-14 grid gap-6 md:grid-cols-2'>
        <div className='relative p-6 rounded-3xl border border-gray-200 shadow-sm bg-gray-50'>
          <span className='absolute top-4 right-4 rounded-full bg-gray-800 px-3 py-1 text-xs font-medium text-white'>
            Active
          </span>
          <h3 className='text-xl font-semibold mb-1'>Free</h3>
          <p className='text-3xl font-bold text-slate-800 mb-1'>$0</p>
          <p className='text-sm text-gray-500 mb-6'>Always free</p>
          <ul className='space-y-3 text-sm text-gray-600'>
            {freeFeatures.map((feature) => (
              <li key={feature} className='flex items-center gap-2'>
                <Check className='w-4 h-4 text-primary shrink-0' />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className='p-6 rounded-3xl border border-gray-200 shadow-lg bg-white'>
          <h3 className='text-xl font-semibold mb-1'>Premium</h3>
          <p className='text-3xl font-bold text-slate-800 mb-1'>$16</p>
          <p className='text-sm text-gray-500 mb-6'>/month · Only billed monthly</p>
          <ul className='space-y-3 text-sm text-gray-600 mb-8'>
            {premiumFeatures.map((feature) => (
              <li key={feature} className='flex items-center gap-2'>
                <Check className='w-4 h-4 text-primary shrink-0' />
                {feature}
              </li>
            ))}
          </ul>
          <button
            type='button'
            className='w-full rounded-xl bg-gray-800 py-3 text-sm font-medium text-white hover:bg-gray-700 transition'
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  )
}

export default Plan
