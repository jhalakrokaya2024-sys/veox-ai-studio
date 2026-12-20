export async function POST(req: Request) {
  const { prompt } = await req.json();
  const token = process.env.REPLICATE_API_TOKEN;
  const res = await fetch("https://api.replicate.com/v1/models/minimax/video-01/predictions", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ input: { prompt } }),
  });
  const data: any = await res.json();
  return Response.json(data);
}

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  const token = process.env.REPLICATE_API_TOKEN;
  const res = await fetch(`https://api.replicate.com/v1/predictions/${id}`, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  const data: any = await res.json();
  return Response.json(data);
} 