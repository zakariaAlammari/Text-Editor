import TextAlign from "@tiptap/extension-text-align";
import { Code, Quote } from "lucide-react";
import {Minus} from "lucide-react";
import { FileCode2 } from "lucide-react";
import { Link2 } from "lucide-react";
import { ImagePlus } from "lucide-react";

{/*إضافة الايقونات*/}
import {
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  Strikethrough,
  Eraser,
  Palette,
  Highlighter,
  ListOrdered,
  Undo2,
  Redo2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify
} from "lucide-react";

{/*تستقبل كائن editor من Tiptapإذا لم يكن موجودًا، لا يتم عرض أي شيء. */}
function Toolbar({ editor }) {
  if (!editor) return null;

  {/*تنسيق الأزرار*/}
  const buttonStyle = (isActive) =>
    `p-2 rounded-lg transition ${
      isActive ? "bg-blue-600 text-white" : "bg-white hover:bg-gray-200"
    }`;

  return (
    <div className="flex gap-2 p-2 border-b bg-gray-50">

      {/*خط مدبب*/}
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={buttonStyle(editor.isActive("bold"))}
      >
        <Bold size={18} />
      </button>
        {/*خط مائل*/}
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={buttonStyle(editor.isActive("italic"))}
      >
        <Italic size={18} />
      </button>
        {/*وضع خط تحت الكلمة*/}

      <button
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={buttonStyle(editor.isActive("underline"))}
      >
        <Underline size={18} />
      </button>

        {/*عنوان رئيسي*/}
      <button
        className={buttonStyle(editor.isActive("heading", { level: 1 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      >
        <Heading1 size={18} />
      </button>

      {/*عنوان فرعي*/}
      <button
        className={buttonStyle(editor.isActive("heading", { level: 2 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <Heading2 size={18} />
      </button>

      {/*قائمة مرتبة*/}
      <button
        className={buttonStyle(editor.isActive("orderedList"))}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered size={18} />
      </button>

      {/*تراجع خطوة*/}
      <button
        className={buttonStyle(false)}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <Undo2 size={18} />
      </button>

      {/*اعادة خطوة*/}
      <button
        className={buttonStyle(false)}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <Redo2 size={18} />
      </button>


      <button
        className={buttonStyle(editor.isActive("strike"))}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough size={18} />
      </button>

      <button
        className={buttonStyle(false)}
        onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
      >
        <Eraser size={18} />
      </button>

      <label
        className={`${buttonStyle(false)} cursor-pointer flex items-center justify-center`}
      >
        <Palette size={18} />
        <input
          type="color"
          className="hidden"
          onChange={(e) =>
            editor.chain().focus().setColor(e.target.value).run()
          }
        />
      </label>

      <button className={buttonStyle(editor.isActive("highlight"))}
              onClick={()=>editor.chain().focus().toggleHighlight().run()}>
            <Highlighter size={18}/>
      </button>
        
        <button className={buttonStyle(editor.isActive({ textAlign:"left"}))}
              onClick={()=>editor.chain().focus().setTextAlign("left").run()}>
            <AlignLeft size={18}/>
      </button>

      <button className={buttonStyle(editor.isActive({ textAlign:"center"}))}
              onClick={()=>editor.chain().focus().setTextAlign("center").run()}>
            <AlignCenter size={18}/>
      </button>

      <button className={buttonStyle(editor.isActive({ textAlign:"right"}))}
              onClick={()=>editor.chain().focus().setTextAlign("right").run()}>
            <AlignRight size={18}/>
      </button>

      <button className={buttonStyle(editor.isActive({ textAlign:"justify"}))}
              onClick={()=>editor.chain().focus().setTextAlign("justify").run()}>
            <AlignJustify size={18}/>
      </button>

      <button className={buttonStyle(editor.isActive({ textAlign:"blokquote"}))}
              onClick={()=>editor.chain().focus().toggleBlockquote().run()}>
            <Quote size={18}/>
      </button>

      <button className={buttonStyle(false)}
              onClick={()=>editor.chain().focus().setHorizontalRule().run()}>
                <Minus size={18}/>
      </button>
                               {/**/}
      <button className={buttonStyle(editor.isActive("code"))}
              onClick={()=>editor.chain().focus().toggleCode().run()}>
                <Code size={18}/>
      </button>

      <button className={buttonStyle(editor.isActive("codeBlock"))}
              onClick={()=>editor.chain().focus().toggleCodeBlock().run()}>
                <FileCode2 size={18}/>
      </button>

      <button className={buttonStyle(editor.isActive("link"))}
              onClick={()=>{
                const url =window.prompt("إدخل الرابط");
                if (!url) return;

                editor
                .chain()
                .focus()
                .setLink({
                  href: url,
                })
                .run()

              }}>
           <Link2 size={18}/>
      </button>

      <button className={buttonStyle(false)}
              onClick={()=>{
                const url = window.prompt("رابط الصورة");

                if (!url) return;

                editor
                .chain()
                .focus()
                .setImage({
                  src: url,
                })
                .run()
              }}>

                <ImagePlus size={18}/>
      </button>
    </div>
  );
}

export default Toolbar;

