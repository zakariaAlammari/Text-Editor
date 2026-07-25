import pool from "../config/database.js";

export default async function documentRoutes(req) {
  const url = new URL(req.url);

  // =============================
  // ✅ CORS (مهم جدًا)
  // =============================
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  // =============================
  // ✅ اختبار السيرفر
  // =============================
  if (url.pathname === "/" && req.method === "GET") {
    return new Response("Backend يعمل بنجاح", {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  // =============================
  // 📄 جلب كل المستندات
  // =============================
  if (url.pathname === "/documents" && req.method === "GET") {
    try {
      const result = await pool.query(
        "SELECT * FROM documents ORDER BY id DESC"
      );

      return new Response(JSON.stringify({
        success: true,
        documents: result.rows,
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });

    } catch (error) {
      console.error(error);

      return new Response(JSON.stringify({
        success: false,
      }), {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  }

  // =============================
  // ➕ إضافة مستند
  // =============================
  if (url.pathname === "/" && req.method === "POST") {
    try {
      const body = await req.json();
      const { title, content } = body;

      const result = await pool.query(
        `INSERT INTO documents (title, content)
         VALUES ($1 , $2)
         RETURNING *`,
        [title, JSON.stringify(content)]
      );

      return new Response(JSON.stringify({
        success: true,
        document: result.rows[0],
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });

    } catch (error) {
      console.error(error);

      return new Response(JSON.stringify({
        success: false,
        message: "فشل في حفظ المستند",
      }), {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  }

  // =============================
  // ✏️ تحديث مستند
  // =============================
  if (url.pathname === "/documents" && req.method === "PUT") {
    try {
      const body = await req.json();
      const { id, title, content } = body;

      const result = await pool.query(
        `UPDATE documents 
         SET title = $1, content = $2 
         WHERE id = $3 
         RETURNING *`,
        [title, JSON.stringify(content), id]
      );

      return new Response(JSON.stringify({
        success: true,
        document: result.rows[0],
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });

    } catch (error) {
      console.error(error);

      return new Response(JSON.stringify({
        success: false,
      }), {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  }

  // =============================
  // 🗑️ حذف مستند
  // =============================
  if (url.pathname === "/documents" && req.method === "DELETE") {
    try {
      const body = await req.json();
      const { id } = body;

      await pool.query(
        "DELETE FROM documents WHERE id = $1",
        [id]
      );

      return new Response(JSON.stringify({
        success: true,
      }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });

    } catch (error) {
      console.error(error);

      return new Response(JSON.stringify({
        success: false,
      }), {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  }

  // =============================
  // ❌ Not Found
  // =============================
  return new Response("Not Found", {
    status: 404,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
}