import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import  Image  from "@tiptap/extension-image";
import Highlight from "@tiptap/extension-highlight";
import {TextStyle} from "@tiptap/extension-text-style";
import  Color  from "@tiptap/extension-color";
import TextAlign from "@tiptap/extension-text-align";

export const editorExtensions = [
          StarterKit,
          Underline,
          Link.configure({
                    openOnClick: false,
          }),
          Image,
          Highlight,
          TextStyle,
          Color,
          TextAlign.configure({
          types: ["heading" , "paragraph"],
          }),
];