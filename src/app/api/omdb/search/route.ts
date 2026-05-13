import { NextResponse } from "next/server";
import { searchTitles } from "@/lib/omdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") ?? "";
  const year = searchParams.get("year") ?? undefined;
  const type = searchParams.get("type") ?? undefined;

  if (!query.trim()) {
    return NextResponse.json({ results: [] });
  }

  try {
    const results = await searchTitles(query, year, type);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json(
      { results: [], error: "No se pudo obtener la búsqueda." },
      { status: 500 },
    );
  }
}
