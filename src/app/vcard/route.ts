import { NextResponse } from "next/server";

import { USER } from "@/features/profile/data/user";
import { decodeEmail, decodePhoneNumber } from "@/utils/string";

export const dynamic = "force-static";

export async function GET() {
  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${USER.lastName};${USER.firstName};;;`,
    `FN:${USER.displayName}`,
    `ADR;TYPE=HOME:;;${USER.address};;;;`,
    `EMAIL;TYPE=INTERNET:${decodeEmail(USER.email)}`,
    `URL:${USER.website}`,
  ];

  if (USER.phoneNumber) {
    lines.push(`TEL;TYPE=CELL:${decodePhoneNumber(USER.phoneNumber)}`);
  }

  if (USER.jobs.length > 0) {
    const primary = USER.jobs[0];
    lines.push(`ORG:${primary.company}`);
    lines.push(`TITLE:${primary.title}`);
  }

  const photo = await getVCardPhoto(USER.avatar);
  if (photo) {
    lines.push(
      `PHOTO;ENCODING=b;TYPE=${photo.mime.toUpperCase()}:${photo.image}`
    );
  }

  lines.push("END:VCARD");

  return new NextResponse(lines.join("\r\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/x-vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename=${USER.username}-vcard.vcf`,
    },
  });
}

async function getVCardPhoto(url: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;

    const buffer = new Uint8Array(await res.arrayBuffer());
    if (buffer.length === 0) return null;

    const contentType = res.headers.get("Content-Type") || "";
    if (!contentType.startsWith("image/")) return null;

    const mime =
      contentType.split("/")[1]?.split(";")[0]?.toLowerCase() || "jpeg";

    return {
      image: Buffer.from(buffer).toString("base64"),
      mime,
    };
  } catch {
    return null;
  }
}
