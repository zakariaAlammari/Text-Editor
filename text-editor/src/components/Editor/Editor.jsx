import { useState, useEffect } from "react";
import Header from "../Header/Header";
import Toolbar from "../Toolbar/Toolbar";
import { useEditor, EditorContent } from "@tiptap/react";
import { editorExtensions } from "./extensions";

function Editor() {
  const editor = useEditor({
    extensions: editorExtensions,
  });

  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);

  // =============================
  // 📥 جلب البيانات
  // =============================
  const fetchDocuments = () => {
    fetch("http://localhost:3000/documents")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDocuments(data.documents);
        }
      });
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // =============================
  // 📄 اختيار مستند
  // =============================
  const handleSelect = (doc) => {
    setSelectedDoc(doc);
    editor.commands.setContent(JSON.parse(doc.content));
  };

  // =============================
  // ➕ مستند جديد
  // =============================
  const handleNew = () => {
    setSelectedDoc(null);
    editor.commands.clearContent();
  };

  // =============================
  // ✏️ تعديل العنوان
  // =============================
  const handleTitleChange = (e) => {
    setSelectedDoc({
      ...selectedDoc,
      title: e.target.value,
    });
  };

  // =============================
  // 🗑️ حذف مستند
  // =============================
  const handleDelete = async (id) => {
    if (!confirm("هل تريد حذف المستند؟")) return;

    await fetch("http://localhost:3000/documents", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchDocuments();

    if (selectedDoc?.id === id) {
      setSelectedDoc(null);
      editor.commands.clearContent();
    }
  };

  // =============================
  // 💾 حفظ (ذكي)
  // =============================
  const handleSave = async () => {
    if (!editor) return;

    const url = selectedDoc
      ? "http://localhost:3000/documents"
      : "http://localhost:3000/";

    const method = selectedDoc ? "PUT" : "POST";

    const body = selectedDoc
      ? {
          id: selectedDoc.id,
          title: selectedDoc?.title || "بدون عنوان",
          content: editor.getJSON(),
        }
      : {
          title: "مستند جديد",
          content: editor.getJSON(),
        };

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (data.success) {
      alert("تم الحفظ ✅");
      fetchDocuments();
    }
  };

  if (!editor) return null;

  // =============================
  // 🎨 UI
  // =============================
  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden">

      {/* 🔝 Header */}
      <Header onSave={handleSave} />

      {/* 🧰 Toolbar */}
      <Toolbar editor={editor} />

      {/* ✏️ عنوان المستند */}
      <div className="p-4 border-b bg-gray-50">
        <input
          type="text"
          placeholder="اكتب عنوان المستند هنا..."
          value={selectedDoc?.title || ""}
          onChange={handleTitleChange}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* 📝 المحرر */}
      <div className="p-8 min-h-[600px]">
        <EditorContent editor={editor} />
      </div>

      {/* 📄 قائمة المستندات */}
      <div className="p-4 border-t bg-gray-50">
        <h2 className="font-bold mb-2 text-lg">📄 المستندات</h2>

        {/* ➕ زر جديد */}
        <button
          onClick={handleNew}
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded mb-3 transition"
        >
          + مستند جديد
        </button>

        {documents.length === 0 && (
          <p className="text-gray-500">لا يوجد مستندات</p>
        )}

        {documents.map(doc => (
          <div
            key={doc.id}
            className={`flex justify-between items-center p-2 mb-2 rounded border cursor-pointer transition 
            ${selectedDoc?.id === doc.id ? "bg-blue-100" : "hover:bg-gray-100"}`}
          >
            <span onClick={() => handleSelect(doc)}>
              {doc.title}
            </span>

            <button
              onClick={() => handleDelete(doc.id)}
              className="text-red-500 hover:text-red-700"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Editor;