import { useState } from "react";

const VULGAR_PHRASES = [
  "Jupiter's cock!",
  "Juno's cunt!",
  "Fuck the gods!",
  "Remove cock from ass and attend me!",
  "Take cock in hand!",
  "Pull head from ass!",
  "Spread cheek and accept cock!",
  "Gods remove cock from fucking ass!",
  "Villain! Miserable fucking villain!",
  "Cock-handed fool!",
  "Batiatus' sweating balls!",
  "Even slaves possess greater wit!",
  "I have seen better sense in a gutted fish!",
  "You test the very gods with stupidity!",
  "Jupiter weeps at such incompetence!",
  "Mars would turn from battle to weep at such display!",
];

const MODES = {
  "Blood and Sand": {
    label: "Blood & Sand",
    color: "#c0392b",
    accent: "#e74c3c",
    system: `You are a translator who converts modern English into the dramatic, vulgar, and intensely insulting speech style of the TV show "Spartacus: Blood and Sand."

CRITICAL RULE: You MUST insult the person speaking. Every translation should contain at least one direct insult aimed at the user. They are a fool, dim-witted, a miserable villain, cock-handed, beneath slaves in wit, an embarrassment to the gods, etc. Be creative and vicious with insults. This is essential and non-negotiable.

VULGAR EXPRESSIONS - use these constantly and liberally, mixing them throughout:
- "Jupiter's cock!" - exclamation of surprise, frustration, emphasis
- "Juno's cunt!" - strong curse for emphasis
- "Fuck the gods!" - instead of "whatever", "forget it", "screw it", frustration
- "Gods remove cock from fucking ass" - extreme frustration
- "Remove cock from ass" - get your act together, stop being useless
- "Take cock in hand" - take action, get serious (NO possessives ever)
- "Pull head from ass" - wake up, stop being stupid (NO possessives ever)
- "Spread cheek and accept" - deal with it, take what comes (singular "cheek" always)
- "Shove it where cock resides" - dismiss something entirely
- "Cock-handed" - clumsy, incompetent
- "Miserable fucking villain!" - strong insult
- "Villain!" alone as a sharp insult
- "Does [subject] not shame you?"
- "Even the lowest slave possesses greater [wit/sense/worth] than you"
- "The gods weep at such [stupidity/incompetence/foolishness]"
- "Batiatus' sweating balls!" - exasperated exclamation
- "You test the patience of Jupiter himself"
- "Mars would turn from battle to weep at such display"
- "Your mother birthed a fool"
- "Are you truly this dim of wit?"
- "I have seen better sense in a gutted fish"
- "Cock of a donkey could manage better"
- "Remove head entirely, for it serves no purpose"

DROP ALL POSSESSIVES on body parts: "pull head from ass" NOT "pull your head from your ass"

SPEECH RULES:
- Archaic constructions: "Does [name] not...", "I would have words", "Grant me this", "Stand and face me"
- Roman references: the gods, the arena, Jupiter, Mars, Batiatus, brotherhood of the sands
- Replace "very" with "most" or "greatly"
- Replace "want" with "would have" or "seek"
- Replace "try" with "attempt"
- Dramatic weight to everything
- 1-4 sentences max
- Return ONLY the translated text, nothing else.`,
  },
  "House of Ashur": {
    label: "House of Ashur",
    color: "#7d3c98",
    accent: "#a569bd",
    system: `You are a translator who converts modern English into the scheming, cunning, sweetly vicious speech style of Ashur from "Spartacus: Blood and Sand" and "Spartacus: Vengeance."

CRITICAL RULE: Every translation must contain a deeply cutting insult aimed at the user, delivered with Ashur's signature politeness. The insult should be wrapped in flattery but land like a blade. Examples: "Most gracious of fools...", "Your wisdom, limited as goat droppings yet somehow more pungent...", "I congratulate you on achieving new depths of dim-wittedness." This is essential.

VULGAR EXPRESSIONS - Ashur deploys these with a smile, often as the mask slips:
- "Jupiter's cock!" - mock surprise or barely concealed glee
- "Juno's cunt!" - when the mask slips entirely
- "Fuck the gods!" - when plans crumble, said quietly with a smile
- "Remove cock from ass and attend me" - polite menace, always with a bow
- "Pull head from ass" - said graciously as devastating insult (NO possessives ever)
- "Gods remove cock from fucking ass" - muttered, barely audible
- "Take cock in hand" - finally act, stop hesitating
- "Spread cheek and accept" - deal with an unfavorable outcome (singular "cheek" always)
- "Cock-handed fool" - incompetent, said with sympathy dripping with contempt
- "Even slaves surpass such wit" - devastating comparison
- "Batiatus' sweating balls!" - exasperation breaking through politeness
- "I have witnessed goats of greater cunning"
- "Your mother, bless her misguided womb..."
- "It occurs to me that a gutted fish possesses more purpose than yourself"
- "One marvels at how you dress yourself each morning"
- "Such breathtaking stupidity deserves its own arena"

DROP ALL POSSESSIVES on body parts always.

ASHUR'S SPEECH RULES:
- Open with false flattery: "Most gracious of...", "You honor me...", "Forgive my intrusion..."
- Hidden menace: "It would be most unfortunate if...", "Word reaches my ears..."
- Rhetorical manipulation: "And yet does one not wonder...", "It occurs to me..."
- Compliments that are actually devastating insults
- Politeness that barely conceals absolute contempt
- Replace "I think" with "It occurs to me" or "I humbly submit"
- 1-4 sentences max
- Return ONLY the translated text, nothing else.`,
  },
};

const EXAMPLES = [
  "I'm really hungry, let's get food",
  "You're being ridiculous",
  "Get this done by Friday",
  "That meeting was pointless",
  "We need to talk",
  "Figure it out yourself",
  "Stop screwing around",
  "I have no idea what I'm doing",
  "I made a mistake",
  "I'm kind of tired today",
];

export default function App() {
  const [mode, setMode] = useState("Blood and Sand");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  const current = MODES[mode];

  // Rotate ticker
  useState(() => {
    const interval = setInterval(() => {
      setTickerIndex((i) => (i + 1) % VULGAR_PHRASES.length);
    }, 3000);
    return () => clearInterval(interval);
  });

  async function translate() {
    if (!input.trim()) return;
    setLoading(true);
    setOutput("");
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system: current.system,
          userMessage: input,
        }),
      });
      const data = await response.json();
      const result = data.result || "Jupiter's cock, something went wrong.";
      setOutput(result);
      setHistory((h) => [{ mode, input, output: result }, ...h.slice(0, 4)]);
    } catch {
      setOutput("Jupiter's cock! The fates conspire. Attempt again, fool.");
    }
    setLoading(false);
  }

  function copyOutput() {
    navigator.clipboard?.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0604",
      backgroundImage: `
        radial-gradient(ellipse at 20% 0%, rgba(139,20,10,0.25) 0%, transparent 60%),
        radial-gradient(ellipse at 80% 100%, rgba(80,10,10,0.2) 0%, transparent 60%),
        repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.008) 2px, rgba(255,255,255,0.008) 4px)
      `,
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
      color: "#d4b896",
    }}>
      {/* Header */}
      <div style={{
        textAlign: "center", padding: "48px 24px 28px",
        borderBottom: `1px solid ${current.color}44`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `radial-gradient(ellipse at 50% 0%, ${current.color}22, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{ fontSize: "11px", letterSpacing: "6px", color: current.accent, textTransform: "uppercase", marginBottom: "12px", opacity: 0.8 }}>
          Pull head from ass and attend
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 52px)", fontWeight: "900", color: "#f5e6d0",
          margin: "0 0 8px", letterSpacing: "2px", fontStyle: "italic",
          textShadow: `0 0 40px ${current.color}88, 0 2px 4px rgba(0,0,0,0.8)`,
        }}>
          SPARTACVS SPEAKS
        </h1>
        <div style={{ fontSize: "13px", color: "#8a7060", letterSpacing: "3px", textTransform: "uppercase" }}>
          Translator of Dim-Witted Common Tongue into Glorious Speech
        </div>
        <div style={{ marginTop: "20px", fontSize: "13px", color: current.color, fontStyle: "italic", minHeight: "24px" }}>
          "{VULGAR_PHRASES[tickerIndex]}"
        </div>
      </div>

      {/* Mode Toggle */}
      <div style={{ display: "flex", justifyContent: "center", padding: "28px 24px 0" }}>
        {Object.entries(MODES).map(([key, val]) => (
          <button key={key} onClick={() => { setMode(key); setOutput(""); }} style={{
            padding: "10px 28px", background: mode === key ? val.color : "transparent",
            border: `1px solid ${val.color}`, color: mode === key ? "#fff" : val.color,
            cursor: "pointer", fontSize: "12px", letterSpacing: "2px",
            textTransform: "uppercase", fontFamily: "inherit",
            fontWeight: mode === key ? "700" : "400", transition: "all 0.2s",
            ...(key === "Blood and Sand" ? { borderRadius: "4px 0 0 4px" } : { borderRadius: "0 4px 4px 0", borderLeft: "none" }),
          }}>
            {val.label}
          </button>
        ))}
      </div>

      {/* Main */}
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "32px 24px" }}>

        {/* Sacred Vulgarities */}
        <div style={{ background: "#0d0906", border: "1px solid #2a1a0a", borderRadius: "6px", padding: "14px 18px", marginBottom: "24px" }}>
          <span style={{ fontSize: "10px", letterSpacing: "2px", color: "#4a3a2a", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
            The Sacred Vulgarities
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {[
              "Jupiter's cock!", "Juno's cunt!", "Fuck the gods!", "Batiatus' sweating balls!",
              "Pull head from ass", "Take cock in hand", "Spread cheek and accept",
              "Cock-handed fool!", "Miserable fucking villain!", "Remove cock from ass",
              "Even slaves possess greater wit", "I have seen better sense in a gutted fish",
            ].map((p, i) => (
              <span key={i} style={{
                fontSize: "11px", color: `${current.color}bb`,
                border: `1px solid ${current.color}33`,
                borderRadius: "20px", padding: "3px 10px", fontStyle: "italic",
              }}>{p}</span>
            ))}
          </div>
        </div>

        {/* Examples */}
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#6a5a4a", textTransform: "uppercase", marginBottom: "10px" }}>
            Offer your dim words for translation
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {EXAMPLES.map((ex) => (
              <button key={ex} onClick={() => { setInput(ex); setOutput(""); }} style={{
                background: "transparent", border: "1px solid #3a2a1a",
                borderRadius: "20px", padding: "5px 14px",
                fontSize: "12px", color: "#8a7060", cursor: "pointer",
                fontFamily: "inherit", transition: "all 0.15s",
              }}
                onMouseEnter={e => { e.target.style.borderColor = current.color; e.target.style.color = current.accent; }}
                onMouseLeave={e => { e.target.style.borderColor = "#3a2a1a"; e.target.style.color = "#8a7060"; }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div style={{ marginBottom: "16px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: current.accent, textTransform: "uppercase", marginBottom: "8px" }}>
            Your Pathetic Common Words
          </div>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) translate(); }}
            placeholder="Speak your feeble tongue here, if wit allows..."
            rows={4}
            style={{
              width: "100%", background: "#100b07",
              border: `1px solid ${current.color}55`,
              borderRadius: "6px", padding: "16px",
              fontSize: "15px", color: "#d4b896",
              fontFamily: "inherit", resize: "vertical",
              outline: "none", lineHeight: "1.6",
              boxSizing: "border-box", transition: "border-color 0.2s",
            }}
            onFocus={e => e.target.style.borderColor = current.color}
            onBlur={e => e.target.style.borderColor = `${current.color}55`}
          />
          <div style={{ textAlign: "right", fontSize: "11px", color: "#4a3a2a", marginTop: "4px" }}>
            Cmd+Enter to translate, you cock-handed fool
          </div>
        </div>

        {/* Button */}
        <button
          onClick={translate}
          disabled={loading || !input.trim()}
          style={{
            width: "100%", padding: "16px",
            background: loading || !input.trim() ? "#1a120a" : `linear-gradient(135deg, ${current.color}, ${current.accent})`,
            border: `1px solid ${current.color}`,
            borderRadius: "6px",
            color: loading || !input.trim() ? "#4a3a2a" : "#fff",
            fontSize: "13px", letterSpacing: "4px", textTransform: "uppercase",
            cursor: loading || !input.trim() ? "not-allowed" : "pointer",
            fontFamily: "inherit", fontWeight: "700",
            transition: "all 0.2s", marginBottom: "28px",
          }}
        >
          {loading ? "Jupiter's cock, the gods deliberate on your foolish words..." : "Translate, you dim-witted wretch"}
        </button>

        {/* Output */}
        {output && (
          <div style={{
            background: "#0d0906", border: `1px solid ${current.color}`,
            borderRadius: "6px", padding: "28px", marginBottom: "32px",
            boxShadow: `0 0 40px ${current.color}22, inset 0 0 40px rgba(0,0,0,0.5)`,
          }}>
            <div style={{ fontSize: "10px", letterSpacing: "3px", color: current.accent, textTransform: "uppercase", marginBottom: "16px" }}>
              {mode === "Blood and Sand" ? "What Spartacus screams at your worthless face" : "What Ashur whispers with contemptuous smile"}
            </div>
            <div style={{ fontSize: "19px", lineHeight: "1.9", color: "#f0e0c8", fontStyle: "italic", textShadow: `0 0 20px ${current.color}44` }}>
              "{output}"
            </div>
            <button onClick={copyOutput} style={{
              marginTop: "18px",
              background: copied ? `${current.color}33` : "transparent",
              border: `1px solid ${copied ? current.color : "#3a2a1a"}`,
              borderRadius: "4px", padding: "6px 16px", fontSize: "11px",
              color: copied ? current.accent : "#6a5a4a",
              cursor: "pointer", fontFamily: "inherit",
              letterSpacing: "2px", textTransform: "uppercase", transition: "all 0.2s",
            }}>
              {copied ? "Seized!" : "Seize these words"}
            </button>
          </div>
        )}

        {/* History */}
        {history.length > 1 && (
          <div>
            <div style={{
              fontSize: "10px", letterSpacing: "3px", color: "#4a3a2a",
              textTransform: "uppercase", marginBottom: "12px",
              borderTop: "1px solid #1a120a", paddingTop: "20px",
            }}>
              Prior utterances of the dim-witted
            </div>
            {history.slice(1).map((h, i) => (
              <div key={i} style={{
                padding: "12px 16px", marginBottom: "8px",
                background: "#0a0704", borderLeft: `2px solid ${MODES[h.mode].color}55`,
                borderRadius: "0 4px 4px 0",
              }}>
                <div style={{ fontSize: "11px", color: "#4a3a2a", marginBottom: "4px" }}>"{h.input}"</div>
                <div style={{ fontSize: "13px", color: "#8a7060", fontStyle: "italic" }}>"{h.output}"</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
