import React from 'react'

function Buttons({title}) {
  return (
<button className="mt-4 w-full bg-[hsl(0,0%,20%)] text-white py-2 px-4 rounded-lg transition">
           {title}
          </button>
  )
}

export default Buttons