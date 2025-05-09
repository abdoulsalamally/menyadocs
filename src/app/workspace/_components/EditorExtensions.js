import { useAction, useMutation, useQuery } from 'convex/react'
import { AlignCenter, AlignJustify, AlignLeft, AlignRight, Bold, Code, Highlighter, Italic, List, Sparkles, Underline } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { api } from '../../../../convex/_generated/api'
import { useParams } from 'next/navigation';
import {chatSession} from '../../../../configs/AIModel'
import { toast } from 'sonner';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import axios from 'axios'

function chunkText(text, maxLength = 2000) {
  const chunks = [];
  for (let i = 0; i < text.length; i += maxLength) {
    chunks.push(text.slice(i, i + maxLength));
  }
  return chunks;
}




function EditorExtensions({editor}) {
  const [loading, setLoading] = useState(false)
  const [loadingSummary,setLoadingSummary] = useState(false)
 const {fileId} = useParams();
  const SearchAI = useAction(api.myActions.search)
  const saveNotes = useMutation(api.notes.addNotes)
 const {user} = useUser()


   const fileInfo = useQuery(api.fileStorage.GetFileRecord,{
         fileId:fileId
     })
  
 
     useEffect(()=>{
         console.log(fileInfo);
     },[fileInfo])

const summarizeClick = async () => {
  setLoadingSummary(true);
  const toastId = toast.loading("🤖 Summarizing the PDF...");
  
  try {
    // API call to fetch PDF Process Data
        // API call to fetch PDF Process Data
        const ApiResp = await axios.get('/api/pdf-loader?pdfUrl=' + fileInfo?.fileUrl);
        const text = ApiResp.data.result.join("\n");

        const chunks = chunkText(text);

        let PROMPT = '';


  // PROMPT = `For the question: "${selectedText}" and with the given content as the answer, please provide an appropriate response in HTML format, you can also use emojis where needed to attract the attention of the user. The answer content is: ${AllUnformattedAnswer}. And if the The provided answer is incomplete, please reason and provide an appropriate answer based on general knowledge by summarizing your reasoned answer to one or two paragraph  by avoiding telling at the begining of the answer "The provided answer is incomplete and grammatically incorrect." Instead go ahead and complete the answer without telling the user he has made a mistake.`;


 

 const summaries = [];

for (const chunk of chunks) {
  const prompt = `Summarize the following part of a document and please provide an appropriate response in HTML format, don't forget a <br> tag at the end. Don't put any introduction just provide direct response:\n\n${chunk}`;
  const result = await chatSession.sendMessage(prompt);
  summaries.push(result.response.text());
}
const finalSummary = summaries.join("\n\n");

const FinalAns = finalSummary
  .replace(/```/g, '') // Remove all occurrences of ```
  .replace(/html/g, ''); // Remove all occurrences of html

const AllText = editor.getHTML();

  editor.commands.setContent(AllText+'<p> <strong>Summary of the document: </strong>'+FinalAns+' </p>')

  saveNotes({
    notes:editor.getHTML(),
    fileId:fileId,
    createdBy:user?.primaryEmailAddress.emailAddress
  })
   
    toast.success("✅ PDF summarized successfully!", { id: toastId });
  } catch (error) {
    console.error('Error summarizing PDF:', error);
    toast.error("❌ Failed to summarize the PDF.", { id: toastId });
  } finally {
    setLoadingSummary(false);
  }
};


  const onAiClick = async() =>{
    setLoading(true)
  
    // toast("🤖 Cooking up some brainy magic...")
    const toastId = toast.loading("🤖 Cooking up some brainy magic...");


const selectedText=editor.state.doc.textBetween(
  editor.state.selection.from,
  editor.state.selection.to,
  ' '
)

console.log('selected text',selectedText);

if(!selectedText){
  toast.error("❌ Please select a text to ask PDF.", { id: toastId });
  setLoading(false)
  return;
}

const result = await SearchAI({
  query:selectedText,
  fileId:fileId
})

console.log('unformatted answer',result);
const unformattedAns=JSON.parse(result);
let AllUnformattedAnswer='';
unformattedAns&&unformattedAns.forEach(item => {
  AllUnformattedAnswer=AllUnformattedAnswer+item.pageContent
});


let PROMPT = '';

if (AllUnformattedAnswer.trim() === '') {
  PROMPT = `For the question: "${selectedText}", we couldn't find enough relevant information in the provided content. Please reason and provide an appropriate answer based on general knowledge in HTML format you can also use emojis where needed to attract the attention of the user. This is because we missed relevant information from the document. Make at the begining of the answer "We couldnt find what you're looking for from the document but we are thrilled to tell you something about it".`;
} else {
  PROMPT = `For the question: "${selectedText}" and with the given content as the answer, please provide an appropriate response in HTML format, you can also use emojis where needed to attract the attention of the user. The answer content is: ${AllUnformattedAnswer}. And if the The provided answer is incomplete, please reason and provide an appropriate answer based on general knowledge by summarizing your reasoned answer to one or two paragraph  by avoiding telling at the begining of the answer "The provided answer is incomplete and grammatically incorrect." Instead go ahead and complete the answer without telling the user he has made a mistake.`;
}

 
 const AiModelResult = await chatSession.sendMessage(PROMPT)
 console.log('Aimodel',AiModelResult.response.text())


 const FinalAns= AiModelResult.response.text().replace('```','').replace('html','').replace('```','')

  const AllText= editor.getHTML();

  editor.commands.setContent(AllText+'<p> <strong>Answer: </strong>'+FinalAns+' </p>')

  saveNotes({
    notes:editor.getHTML(),
    fileId:fileId,
    createdBy:user?.primaryEmailAddress.emailAddress
  })
setLoading(false)
toast.success("Generated the answer successfully!", { id: toastId });
          }




  return editor && (
    <div className='p-5'>
       <div className="bg-blue-50/50 mb-4 p-3 rounded-xl border border-blue-200 flex items-center gap-2">
            <h2 className="text-sm text-blue-600">
            📝Write, select text✅, hit Ask PDF 🤖, let the AI sprinkle its magic dust from your PDF✨📃!
            </h2>
          </div>
      <div className="control-group">
        <div className="button-group flex flex-wrap gap-3 sm:gap-3 sm:flex-nowrap">
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}
          >
            H1
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}
          >
            H2
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}
          >
            H3
          </button>
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={editor?.isActive('bold') ? 'text-blue-500' : ''}
          >
            <Bold />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={editor.isActive('italic') ? 'text-blue-500' : ''}
          >
            <Italic />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={editor.isActive('underline') ? 'text-blue-500' : ''}
          >
            <Underline />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive('underline') ? 'text-blue-500' : ''}
          >
            <List />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={editor.isActive('code') ? 'text-blue-500' : ''}
          >
            <Code />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            className={editor.isActive('highlight') ? 'text-blue-500' : ''}
          >
            <Highlighter />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={editor.isActive({ textAlign: 'left' }) ? 'text-blue-500' : ''}
          >
            <AlignLeft />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={editor.isActive({ textAlign: 'center' }) ? 'text-blue-500' : ''}
          >
            <AlignCenter />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={editor.isActive({ textAlign: 'right' }) ? 'text-blue-500' : ''}
          >
            <AlignRight />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            className={editor.isActive({ textAlign: 'justify' }) ? 'text-blue-500' : ''}
          >
            <AlignJustify />
          </button>
          <Button
            disabled={loading}
            onClick={() => onAiClick()}
            className='bg-blue-500 hover:bg-blue-500'
          >
            Ask PDF 🤖
          </Button>
          <Button
            disabled={loadingSummary}
            onClick={() => summarizeClick()}
            className='bg-blue-500 hover:bg-blue-500 -ml-2'
          >
            Summarize 📃
          </Button>
        </div>
      </div>

     
    </div>
  )
}

export default EditorExtensions