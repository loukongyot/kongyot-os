import { NextResponse } from "next/server";

type SheetRow = Record<string, string>;

const countColumnNames = ["จำนวนนักเรียน", "จำนวน", "นักเรียน", "students", "count", "total"];
const levelColumnNames = ["ระดับชั้น", "ชั้น", "level", "grade"];
const roomColumnNames = ["ห้อง", "ห้องเรียน", "room", "class"];

function parseCsvLine(line: string) {
  const cells: string[] = [];
  let currentCell = "";
  let insideQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    const nextCharacter = line[index + 1];

    if (character === "\"" && nextCharacter === "\"") {
      currentCell += "\"";
      index += 1;
    } else if (character === "\"") {
      insideQuotes = !insideQuotes;
    } else if (character === "," && !insideQuotes) {
      cells.push(currentCell.trim());
      currentCell = "";
    } else {
      currentCell += character;
    }
  }

  cells.push(currentCell.trim());
  return cells;
}

function parseCsv(csvText: string) {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const headers = parseCsvLine(lines[0] ?? "");

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);

    return headers.reduce<SheetRow>((row, header, index) => {
      row[header] = values[index] ?? "";
      return row;
    }, {});
  });
}

function findColumn(headers: string[], possibleNames: string[]) {
  return headers.find((header) => {
    const normalizedHeader = header.trim().toLowerCase();
    return possibleNames.some((name) => normalizedHeader.includes(name.toLowerCase()));
  });
}

function toNumber(value: string) {
  const numberOnly = value.replace(/[^\d.]/g, "");
  const parsedNumber = Number(numberOnly);

  return Number.isFinite(parsedNumber) ? parsedNumber : 0;
}

export async function GET() {
  const sheetUrl = process.env.GOOGLE_SHEETS_CSV_URL;

  if (!sheetUrl) {
    return NextResponse.json(
      {
        message: "ยังไม่ได้ใส่ GOOGLE_SHEETS_CSV_URL ในไฟล์ .env.local"
      },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(sheetUrl, {
      cache: "no-store"
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          message: "อ่านข้อมูลจาก Google Sheets ไม่สำเร็จ กรุณาตรวจสอบว่าเป็นลิงก์ CSV export แบบ public"
        },
        { status: response.status }
      );
    }

    const csvText = await response.text();
    const rows = parseCsv(csvText);
    const headers = Object.keys(rows[0] ?? {});
    const countColumn = findColumn(headers, countColumnNames);
    const levelColumn = findColumn(headers, levelColumnNames);
    const roomColumn = findColumn(headers, roomColumnNames);

    const totalStudents = countColumn
      ? rows.reduce((total, row) => total + toNumber(row[countColumn] ?? ""), 0)
      : rows.length;

    const levels = rows.reduce<Record<string, number>>((summary, row) => {
      const levelName = levelColumn ? row[levelColumn] : "ไม่ระบุระดับชั้น";
      const amount = countColumn ? toNumber(row[countColumn] ?? "") : 1;
      const displayName = levelName || "ไม่ระบุระดับชั้น";

      summary[displayName] = (summary[displayName] ?? 0) + amount;
      return summary;
    }, {});

    return NextResponse.json({
      totalStudents,
      totalRows: rows.length,
      updatedAt: new Date().toISOString(),
      columns: {
        count: countColumn ?? null,
        level: levelColumn ?? null,
        room: roomColumn ?? null
      },
      byLevel: Object.entries(levels).map(([name, value]) => ({ name, value })),
      previewRows: rows.slice(0, 5)
    });
  } catch {
    return NextResponse.json(
      {
        message: "เกิดข้อผิดพลาดระหว่างเชื่อมต่อ Google Sheets"
      },
      { status: 500 }
    );
  }
}
