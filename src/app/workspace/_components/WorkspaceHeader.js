import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import React from 'react'

function WorkspaceHeader({filename}) {
  return (
    <div className='p-4 flex justify-between shadow-md'>
        <Image src={'/logo.png'} alt='logo' width={180} height={100}/>
        <h2 className='font-bold'>{filename}</h2>
        <div className='flex gap-2 items-center'>
        {/* <div className="bg-green-50/50  rounded-xl border pl-3 border-green-200 flex items-center gap-2">
            <h2 className="text-sm text-green-600">
           Notes are saved by default 
            </h2>
          </div> */}
            <Button className=''>
                <span className='mr-2'>🔗</span> Share
            </Button>
            <UserButton />
        </div>
    </div>
  )
}

export default WorkspaceHeader