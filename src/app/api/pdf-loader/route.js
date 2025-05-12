import { NextResponse } from "next/server";
import { WebPDFLoader } from "@langchain/community/document_loaders/web/pdf";
// import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
// const pdfUrl = 'https://modest-heron-8.convex.cloud/api/storage/3039cca8-5b85-47a7-9183-3a38e4dd1d8f'

export async function GET(req){
    //1. load pdf file

    const reqUrl = req.url;
    const {searchParams} = new URL(reqUrl);
    const pdfUrl=searchParams.get('pdfUrl');

    const response= await fetch(pdfUrl);
    const data=await response.blob();
    const loader=new WebPDFLoader(data);

    const docs=await loader.load();


    let pdfTextContent='';
    docs.forEach(doc=>{
        pdfTextContent=pdfTextContent+doc.pageContent;
    })

    //2. split the text

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 20,
      });

      const output = await splitter.createDocuments([pdfTextContent]);


   let splitterList=[];
   output.forEach(doc=>{
    splitterList.push(doc.pageContent);
   })

    return NextResponse.json({result:splitterList})
}