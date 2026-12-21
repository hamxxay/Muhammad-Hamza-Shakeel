import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

export async function GET() {
  const directory = join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");
  const [regular, bold] = await Promise.all([
    readFile(join(directory, "Geist-Regular.ttf")),
    readFile(join(directory, "Geist-Bold.ttf")),
  ]);
  const lime = "#d4ff00";
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      background: "#090c0f", color: "#f5f5f5", padding: 72, fontFamily: "Geist",
    }}>
      <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
        MHS<span style={{ color: lime }}>.</span>
      </div>
      <div style={{
        marginTop: "auto", fontSize: 108, fontWeight: 700,
        lineHeight: 1, letterSpacing: "-5px",
      }}>
        {profile.name}
      </div>
      <div style={{ display: "flex", fontSize: 34, marginTop: 32 }}>
        <span style={{ color: lime }}>{profile.title}</span>
        <span style={{ marginLeft: 32, color: "#b4b8bf" }}>{profile.location}</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: bold, weight: 700 },
      ],
    },
  );
}
