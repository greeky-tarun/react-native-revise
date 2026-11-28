import { db } from "@/lib/db";

type Ctx = { params: { id: string } };

//_ means just ignore for it now
export async function GET(_req: Request, { params }: Ctx) {}

export async function PATCH(request: Request, { params }: Ctx) {}

export async function PUT(request: Request, { params }: Ctx) {}

export async function DELETE(request: Request, { params }: Ctx) {}
