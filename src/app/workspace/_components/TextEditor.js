import { EditorContent, useEditor } from '@tiptap/react'
import React, { useEffect } from 'react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import EditorExtensions from './EditorExtensions'
import Highlight from '@tiptap/extension-highlight'
import Code from '@tiptap/extension-code'
import BulletList from '@tiptap/extension-bullet-list'
import ListItem from '@tiptap/extension-list-item'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'

function TextEditor({fileId}) {

  const GetNoteQuery = useQuery(api.notes.getNotes,{
    fileId:fileId
  })

  // console.log('GetNoteQuery',GetNoteQuery);

    const editor = useEditor({
        extensions: [StarterKit,Highlight,Code,BulletList,ListItem,Underline, TextAlign.configure({
            types: ['heading', 'paragraph'],
          }),
            Placeholder.configure({
                placeholder: 'Write something …'
              }),
        ],
        editorProps:{
           attributes:{
            class:'focus:outline-none h-screen p-5'
           } 
        }
      })

      useEffect(()=>{
      
          GetNoteQuery&&editor.commands.setContent(GetNoteQuery)
  
      },[GetNoteQuery&&editor])

     
  return (
    <div >
        <EditorExtensions editor={editor}/>
       <div className='overflow-scroll h-[70vh]'>
       <EditorContent editor={editor} />
       </div>
    </div>
  )
}

export default TextEditor