import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, AudioLines, Menu, X, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PACKAGES } from "@/lib/pricing-data";
import { scenarios } from "@/lib/demo";
import { voiceStatus, connectVoice } from "@/lib/voice.functions";

function Signal() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    let frame = 0,
      last = -100,
      tilt = 0;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw(now: number) {
      if (!still) frame = requestAnimationFrame(draw);
      if (now - last < 45 || canvas.getBoundingClientRect().bottom < 0) return;
      last = now;
      const t = now * 0.00048;
      ctx.clearRect(0, 0, 1200, 1200);
      ctx.save();
      ctx.translate(600, 600);
      ctx.rotate(-0.42 + tilt * 0.16);
      ctx.globalCompositeOperation = "lighter";
      // Nested ripples forming a spiralling, hollow voice sculpture.
      for (let j = 0; j < 172; j++) {
        const v = (j / 172) * Math.PI * 2;
        ctx.beginPath();
        for (let i = 0; i <= 360; i++) {
          const u = (i * Math.PI) / 180;
          const w = v + 2 * u + 0.65 * Math.sin(3 * u + t) + t;
          const r = 326 + 130 * Math.cos(w) + 40 * Math.sin(3 * u + t) + 23 * Math.cos(u - t);
          const x = r * Math.cos(u),
            y = r * Math.sin(u) * 0.78 + 143 * Math.sin(w) + 50 * Math.cos(2 * u - t);
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(212,241,9," + (0.16 + (0.36 * (1 + Math.cos(v + t))) / 2) + ")";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      ctx.restore();
    }
    canvas.onpointermove = (e) => {
      tilt = e.offsetX / canvas.clientWidth - 0.5;
    };
    draw(0);
    return () => {
      cancelAnimationFrame(frame);
      canvas.onpointermove = null;
    };
  }, []);
  return <canvas ref={ref} width="1200" height="1200" aria-hidden />;
}
function Consultation({ plan, label = "Book a consultation" }: { plan?: string; label?: string }) {
  return (
    <Button asChild variant="signature" size="signature" className="pill">
      <a
        href="#start"
        onClick={() => {
          if (plan) {
            const field = document.querySelector<HTMLSelectElement>("#need");
            if (field) field.value = plan;
          }
        }}
      >
        {label}
        <ArrowUpRight />
      </a>
    </Button>
  );
}
export function Studio() {
  const [menu, setMenu] = useState(false),
    [index, choose] = useState(0),
    [step, next] = useState(0),
    [ready, enable] = useState(false);
  const [status, set] = useState(""),
    [busy, active] = useState(false);
  const [seconds, tick] = useState(0);
  const [muted, mute] = useState(false);
  const mic = useRef<MediaStreamTrack | null>(null);
  const [sticky, show] = useState(false);
  useEffect(() => {
    const check = () =>
      show(
        window.scrollY > 440 &&
          (document.getElementById("start")?.getBoundingClientRect().top ?? 0) > window.innerHeight,
      );
    check();
    window.addEventListener("scroll", check, { passive: true });
    const stop = () => close.current();
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("pagehide", stop);
    };
  }, []);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<() => void>(() => {});
  const demo = scenarios[index]!;
  useEffect(() => {
    voiceStatus()
      .then(enable)
      .catch(() => enable(false));
    return () => close.current();
  }, []);
  function open(i: number) {
    choose(i);
    next(0);
    set("");
    dialog.current?.showModal();
  }
  async function call() {
    let ended = false,
      stream: MediaStream | undefined,
      peer: RTCPeerConnection | undefined;
    const audio = new Audio();
    let timer = window.setTimeout(() => end("Connection timed out."), 30000);
    let countdown: number | undefined;
    function end(message = "") {
      if (ended) return;
      ended = true;
      clearInterval(countdown);
      tick(0);
      mic.current = null;
      mute(false);
      clearTimeout(timer);
      stream?.getTracks().forEach((track) => track.stop());
      peer?.close();
      audio.srcObject = null;
      active(false);
      set(message);
    }
    close.current = () => end();
    active(true);
    set("Allow microphone access to connect. You can cancel at any time.");
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (ended) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const pc = (peer = new RTCPeerConnection());
      pc.ontrack = (e) => {
        audio.srcObject = e.streams[0]!;
        audio.play().catch(() => end("Audio blocked by browser."));
      };
      pc.onconnectionstatechange = () => {
        if (["failed", "disconnected"].includes(pc.connectionState)) end("Disconnected.");
      };
      mic.current = stream.getAudioTracks()[0]!;
      mic.current.onended = () => end("Microphone disconnected.");
      pc.addTrack(mic.current, stream);
      set("Connecting to June…");
      const channel = pc.createDataChannel("oai-events");
      channel.onclose = () => end("Call ended.");
      channel.onopen = () => {
        if (ended) return;
        set("On call with June");
        tick(90);
        countdown = window.setInterval(() => tick((n) => Math.max(0, n - 1)), 1000);
        clearTimeout(timer);
        timer = window.setTimeout(() => end("Demo complete."), 90000);
        channel.send(JSON.stringify({ type: "response.create" }));
      };
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      const sdp = await connectVoice({ data: { index, sdp: offer.sdp! } });
      if (!ended) await pc.setRemoteDescription({ type: "answer", sdp });
    } catch (error) {
      end(
        error instanceof DOMException && error.name === "NotAllowedError"
          ? "Microphone access denied. Allow it in site settings or use the sample."
          : "Couldn’t connect. Check microphone access or try the sample.",
      );
    }
  }
  return (
    <div className="studio" id="top">
      {sticky && (
        <a className="consult-float" href="#start">
          Request a consultation ↗
        </a>
      )}
      <header>
        <a className="word" href="#top">
          Sunday <i>&amp;</i> Ink
        </a>
        <nav id="main-links" data-open={menu} onClick={() => setMenu(false)}>
          {["Services", "Work", "Pricing", "Contact"].map((x) => (
            <a
              key={x}
              href={x === "Work" ? "/work" : "#" + (x === "Contact" ? "start" : x.toLowerCase())}
            >
              {x}
            </a>
          ))}
        </nav>
        <Consultation label="Let’s talk" />
        <button
          className="toggle"
          aria-label="Toggle navigation"
          aria-controls="main-links"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <section className="intro">
        <div className="pitch">
          <small>
            <b /> AI &amp; digital design studio
          </small>
          <h1>
            Missed calls.
            <br />
            Missed revenue.
            <br />
            <i>Never again.</i>
          </h1>
          <p>
            Meet June, your 24/7 AI receptionist. She answers questions, handles appointments and
            captures leads while you work or sleep.
          </p>
          <div className="actions">
            <Button
              variant="signature"
              size="signature"
              className="pill"
              onClick={() => open(index)}
            >
              <AudioLines />
              Talk to June.
            </Button>
            <a href="#calculator">
              Calculate your missed revenue. <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <div className="orb">
          <Signal />
          <small>June &nbsp; / &nbsp; AI receptionist</small>
        </div>
      </section>
      <div className="industries">
        <small>Explore a demo</small>
        {scenarios.map((s, i) => (
          <button key={s.name} onClick={() => open(i)}>
            <sup>0{i + 1}</sup>
            {s.name}
            <ArrowUpRight />
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => close.current()} aria-label="Receptionist demo">
        <button aria-label="Close" className="dismiss" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <small>
          <b /> Practice call
        </small>
        <h2>
          Meet <i>June.</i>
        </h2>
        {busy && (
          <div className="call-art">
            <Signal />
          </div>
        )}
        <div className="choices">
          {scenarios.map((s, i) => (
            <button disabled={busy} aria-pressed={index === i} key={i} onClick={() => open(i)}>
              {s.name}
            </button>
          ))}
        </div>
        <p>
          {ready
            ? "90-second AI call via OpenAI. Your microphone audio goes to OpenAI. Use fictional details only. No real bookings."
            : "Live voice is unavailable. Try a scripted conversation below. No real bookings."}
        </p>
        {ready && (
          <button className="speak" onClick={() => (busy ? close.current() : call())}>
            <Mic size={18} />
            {busy ? (seconds ? "End call" : "Cancel") : "Start voice call"}
          </button>
        )}
        {busy && seconds > 0 && (
          <>
            <button
              className="mute"
              aria-pressed={muted}
              onClick={() => {
                if (mic.current) {
                  mic.current.enabled = muted;
                  mute(!muted);
                }
              }}
            >
              {muted ? "Unmute" : "Mute"}
            </button>
            <span role="timer">{seconds}s left</span>
          </>
        )}
        <p role="status">{status}</p>
        {!busy && (
          <div className="sample" aria-live="polite">
            <small>Sample conversation</small>
            <p>June · Welcome! How can I help?</p>
            {step > 0 && (
              <>
                <p>You · {demo.question}</p>
                <p>June · {demo.answer}</p>
              </>
            )}
            {step > 1 && (
              <>
                <p>You · {demo.follow}</p>
                <p>June · {demo.reply}</p>
              </>
            )}
            <button onClick={() => next((step + 1) % 3)}>
              {[demo.question, demo.follow, "Restart sample"][step]} →
            </button>
          </div>
        )}
        <a href="#start" onClick={() => dialog.current?.close()}>
          Discuss my business ↗
        </a>
      </dialog>
    </div>
  );
}

export function Plans() {
  return (
    <section id="pricing" className="plans">
      <small>Monthly packages</small>
      <h2>
        Choose your <i>setup.</i>
      </h2>
      <div>
        {PACKAGES.map((p) => (
          <article key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.audience}</p>
            <strong>{p.price}</strong> / month<p>+ {p.setup} setup</p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>↳ {f}</li>
              ))}
            </ul>
            <Consultation plan={p.name} />
          </article>
        ))}
      </div>
      <p>
        Need a website or brand identity? <a href="#start">Request a custom quote ↗</a>
      </p>
    </section>
  );
}
