import "@blocknote/core/fonts/inter.css";
import {useCreateBlockNote} from "@blocknote/react";
import {BlockNoteView} from "@blocknote/shadcn";
import "@blocknote/shadcn/style.css";
import "./editor.css"
import { defaultBlockSpecs , BlockNoteSchema } from "@blocknote/core";
import { Alert } from "./alert";

const schema = BlockNoteSchema.create({
  blockSpecs: {
    // Adds all default blocks.
    ...defaultBlockSpecs,
    // Adds the Alert block.
    alert: Alert,
  },
});
export default function Editor(){
    const editor = useCreateBlockNote({
     schema,
        initialContent : [
           { id : "x",
            type : "heading",
        content : "",
    },  {
        type: "alert",
        content: "This is an example alert",
      },
        {
            type : 'paragraph',     
            content : "Hi from p block"
        }
        ]
    });

    return (
        <div className="container min-w-screen min-h-screen">
           <BlockNoteView 
        editor={editor}
        ></BlockNoteView>  
        </div>

    )
}