import pool from "./src/config/database.js";
import documentRoutes from "./src/routes/document.routes.js";

try{
  const result = await pool.query("SELECT NOW()");
  console.log("تم الاتصال بقاعدة البيانات");

  console.log(result.rows[0]);

  await pool.query(`CREATE TABLE IF NOT EXISTS documents(
                    id SERIAL PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    content JSONB NOT NULL,
                    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    );
                  `);

                  console.log("تم إنشاء جدول او كان موجوداً بالفعل Documents");

}catch (error){
  console.log("فشل الاتصال او إنشاء الجدول");
  console.error(error);
}

const server = Bun.serve({
  port: 3000,

  fetch(req){
    return documentRoutes(req);
  },
});

console.log(`Serevr running on http://localhost:${server.port}`);