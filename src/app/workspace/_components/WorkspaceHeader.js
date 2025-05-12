import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import React from 'react'

function WorkspaceHeader({filename}) {

   const shareNotes = async () => {
      // const content = editor.getHTML()
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'My Notes',
            text: 'Check out my notes!',
            url: window.location.href, // optionally use a link to these notes
          })
        } catch (error) {
          console.error('Error sharing:', error)
        }
      } else {
        // fallback: copy the content to the clipboard
        // try {
        //   await navigator.clipboard.writeText(content)
        //   toast.success("Notes copied to clipboard!")
        // } catch (error) {
        //   console.error('Failed to copy:', error)
        // }
      }
    }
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
            <Button className='' onClick={shareNotes}>
                <span className='mr-2'>🔗</span> Share
            </Button>
            <UserButton />
        </div>
    </div>
  )
}

export default WorkspaceHeader