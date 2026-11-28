import { db } from "@/lib/db";

type Ctx = { params: { id: string } };

//_ means just ignore for it now
export async function GET(_req: Request, { params }: Ctx) {
  try {
    const result = await db.execute({
      sql: "SELECT * FROM user_data where id = ?",
      args: [params.id],
    });
    return Response.json(result.rows);
  } catch (error) {
    return Response.json({
      error: "Failed to fetch data",
      status: 500,
    });
  }
}

export async function PATCH(request: Request, { params }: Ctx) {
  try {
    const body = await request.json();
    const result = db.execute({
      sql: "UPDATE user_data SET name= ?, email = ? WHERE id = ?",
      args: [body.name, body.email, params.id],
    });
    return Response.json({
      message: "Data updated successfully",
      rowsAffected: (await result).rowsAffected,
    });
  } catch (error) {
    return Response.json({ error: "Failed to update data" }, { status: 500 });
  }
}

// export async function PUT(request: Request, { params }: Ctx) {}

export async function DELETE(request: Request, { params }: Ctx) {
  try {
    const result = await db.execute({
      sql: "DELETE FROM user_data WHERE id = ?",
      args: [params.id],
    });
    return Response.json({
      message: "Data deleted successfully",
      rowsAffected: result.rowsAffected,
    });
  } catch (error) {
    return Response.json({
      error: "Invalid Id",
      status: 500,
    });
  }
}
