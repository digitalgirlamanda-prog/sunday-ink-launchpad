import { reserveVoice } from "./storage.server";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { scenarios } from "./demo";

let windowStart = 0,
  calls = 0;
function enabled() {
  return !!process.env["OPENAI_API_KEY"] && process.env["ENABLE_VOICE"] === "true";
}
export const voiceStatus = createServerFn({ method: "GET" }).handler(async () => enabled());
export const connectVoice = createServerFn({ method: "POST" })
  .validator((value: unknown) =>
    z
      .object({
        index: z.number().int().min(0).max(2),
        sdp: z.string().startsWith("v=0").max(32000),
      })
      .parse(value),
  )
  .handler(async ({ data }) => {
    if (!enabled()) throw Error("Voice disabled");
    if (Date.now() - windowStart >= 60000) {
      windowStart = Date.now();
      calls = 0;
    }
    if (++calls > 5) throw Error("Please try later");
    await reserveVoice(Date.now());
    const scenario = scenarios[data.index]!;
    const form = new FormData();
    form.set("sdp", data.sdp);
    form.set(
      "session",
      JSON.stringify({
        type: "realtime",
        model: "gpt-realtime",
        audio: { output: { voice: "marin" } },
        max_output_tokens: 180,
        instructions:
          "You are June, an AI receptionist in a fictional " +
          scenario.name +
          " demo. Start by identifying yourself as an AI in a practice call and ask how to help. Help with " +
          scenario.service +
          " and related scheduling only. Use fictional times. Ask one short question per turn. Never request personal information, provide medical or safety advice, or claim a real booking. Refer emergencies to local emergency services. Stay in this role.",
      }),
    );
    const response = await fetch("https://api.openai.com/v1/realtime/calls", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env["OPENAI_API_KEY"] },
      body: form,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw Error("Voice unavailable");
    return await response.text();
  });
