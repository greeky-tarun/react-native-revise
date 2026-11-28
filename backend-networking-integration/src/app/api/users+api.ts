import { db } from "@/lib/db";

export async function GET() {
  try {
    const reuslt = await db.execute({
      sql: "SELECT * FROM user_data",
    });
    return Response.json(reuslt.rows);
  } catch (error) {
    return Response.json({
      error: "Failed to fetch result",
      status: 500,
    });
  }
}

export async function POST(request: Request) {
  const { name, email } = await request.json();
  if (!name || !email) {
    return Response.json({
      error: "Name and Email are required",
      status: 400,
    });
  }
  try {
    const result = await db.execute({
      sql: "INSERT INTO user_data (name, email) VALUES (?,?)",
      args: [name, email],
    });
    return Response.json(
      {
        id:
          result.lastInsertRowid !== undefined
            ? Number(result.lastInsertRowid)
            : null,
        name,
        email,
      },
      { status: 201 },
    );
  } catch (error) {
    return Response.json({ error: "Failed to create user", status: 500 });
  }
}
