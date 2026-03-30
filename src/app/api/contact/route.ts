import { NextResponse } from "next/server";

const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1457406206602776741/A-dGhbpVt6HzwSNJVguZ1OLf-ngkyO1NkucsW_aE8p4sIa_b_CG93Cbf-FKjDZWf7ZMS";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, message } = body;

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "모든 필드를 입력해주세요." },
        { status: 400 }
      );
    }

    const now = new Date().toLocaleString("ko-KR", {
      timeZone: "Asia/Seoul",
    });

    const discordPayload = {
      embeds: [
        {
          title: "📋 새로운 문의가 접수되었습니다!",
          color: 0xf97316,
          fields: [
            { name: "👤 이름", value: name, inline: true },
            { name: "📞 연락처", value: phone, inline: true },
            { name: "💬 문의내용", value: message },
            { name: "🕐 접수시간", value: now, inline: true },
          ],
          footer: {
            text: "힐링케어 시트 - 랜딩페이지 문의",
          },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const discordResponse = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(discordPayload),
    });

    if (!discordResponse.ok) {
      console.error("Discord webhook error:", await discordResponse.text());
      return NextResponse.json(
        { error: "문의 전송에 실패했습니다. 잠시 후 다시 시도해주세요." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "문의가 접수되었습니다." });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
