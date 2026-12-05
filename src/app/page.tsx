import fs from "node:fs";
import path from "node:path";
import Portfolio from "@/components/portfolio";

export default function Home() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "profile.jpg")
  );

  return <Portfolio hasProfilePhoto={hasProfilePhoto} />;
}
