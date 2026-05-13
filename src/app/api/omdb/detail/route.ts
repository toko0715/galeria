import { NextResponse } from "next/server";
import { getTitleById } from "@/lib/omdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") ?? "";

  if (!id.trim()) {
    return NextResponse.json({ error: "Falta el id." }, { status: 400 });
  }

  try {
    const result = await getTitleById(id);

    if (result.Response === "False") {
      return NextResponse.json({ error: result.Error ?? "No encontrado." }, { status: 404 });
    }

    return NextResponse.json({ result });
  } catch {
    return NextResponse.json(
      { error: "No se pudo obtener el detalle." },
      { status: 500 },
    );
  }
}
