import {generateReply} from "@/lib/ai/services/generateReply";
import {NextResponse} from "next/server";

export const POST = async (req: Request) => {
  const {messages} = await req.json();

  try {
    const answer = await generateReply(messages);
    return NextResponse.json({answer});
  } catch {
    return NextResponse.json(
      {error: "Failed to generate response"},
      {status: 500},
    );
  }
};
