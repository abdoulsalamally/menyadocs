import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import React from 'react'

function WorkspaceHeader({filename}) {
  return (
    <div className='p-4 flex justify-between shadow-md'>
        <Image src={'/logo.svg'} alt='logo' width={140} height={100}/>
        <h2 className='font-bold'>{filename}</h2>
        <div className='flex gap-2 items-center'>
            <Button className=''>
                <span className='mr-2'>💾</span> Save
            </Button>
            <Button className=''>
                <span className='mr-2'>🔗</span> Share
            </Button>
            <UserButton />
        </div>
    </div>
  )
}

export default WorkspaceHeader