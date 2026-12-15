import { useEffect, useRef, useState } from "react";
import { chatKey, readChat, saveChat } from "./chatMemory";
import type { Turn, LocalCV, Progress } from "./ragEngine";
import type { ResumeLang } from "./types";
import { cacheState, clearModels } from "./ragCache";
import "./ask.css";

const copy = {
  es: {
    open: "Preguntar al CV", title: "Chat con el CV de Cristo", intro: "Explora mi experiencia",
    help: "Pregúntame por la experiencia de Cristo en español o inglés. Puedes hacer preguntas de seguimiento y consultar las fuentes.",
    size: "Primera descarga de unos 545 MB. El navegador guardará los modelos si tiene espacio. Puede tardar más en móvil.",
    privacy: "El chat se guarda en este navegador hasta que borres el historial.", start: "Activar IA local", resume: "Continuar chat",
    storage: "Borrar modelos", cached: "Los dos modelos están guardados en este navegador.", licenses: "Licencias",
    close: "Cerrar", cancel: "Cancelar", download: "Preparando modelos", loading: "Cargando IA local",
    indexing: "Leyendo el CV", thinking: "Buscando en el CV…", ask: "Enviar", placeholder: "Escribe tu pregunta…",
    language: "Idioma de respuesta", sources: "Ver fuentes", reset: "Borrar historial", note: "La IA puede equivocarse. Comprueba las fuentes.",
    error: "No se pudo iniciar la IA. Comprueba la conexión y la memoria disponible e inténtalo de nuevo.",
    temporary: "No se pudo guardar el historial. El chat solo estará disponible en esta pestaña.",
    failed: "No se pudo completar la respuesta. Prueba otra vez.", retry: "Reintentar",
    examples: ["¿Tiene experiencia?", "¿Sabe de K8s?", "¿Qué ha hecho en IA?"]
  },
  en: {
    open: "Ask the CV", title: "Chat about Cristo", intro: "Explore my experience",
    help: "Ask about Cristo’s experience in English or Spanish. You can ask follow-up questions and check the sources.",
    size: "About 545 MB on first use. Your browser saves the models if space allows. It may take longer on mobile.",
    privacy: "Your chat stays in this browser until you clear the history.", start: "Enable local AI", resume: "Continue chat",
    storage: "Remove models", cached: "Both models are saved in this browser.", licenses: "Licenses",
    close: "Close", cancel: "Cancel", download: "Preparing models", loading: "Loading local AI",
    indexing: "Reading the CV", thinking: "Searching the CV…", ask: "Send", placeholder: "Ask a question…",
    language: "Answer language", sources: "View sources", reset: "Clear history", note: "AI can make mistakes. Check the sources.",
    error: "Could not start the AI. Check your connection and available memory, then try again.",
    temporary: "Storage unavailable. This chat is only available in this tab.",
    failed: "Could not complete the answer. Please try again.", retry: "Retry",
    examples: ["What can Cristo do?", "Does he know K8s?", "What has he done with AI?"]
  }
};


export function AskCV({ lang }: { lang: ResumeLang }) {
  const t = copy[lang];
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const engine = useRef<LocalCV>();
  const task = useRef<AbortController>();
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [ready, setReady] = useState(false);
  const [cached, setCached] = useState<"empty" | "ready" | "partial">("empty");
  const [error, setError] = useState(false);
  const [mode, setMode] = useState<"auto" | ResumeLang>("auto");
  const [turns, setTurns] = useState<Turn[]>(readChat);
  const [temporary, setTemporary] = useState(false);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState("");

  function remember(history: Turn[]) {
    setTurns(history);
    setTemporary(!saveChat(history));
  }

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== chatKey && event.key !== null) return;
      task.current?.abort();
      setTurns(readChat());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function release() {
    void engine.current?.close();
    engine.current = undefined;
    setReady(false);
  }

  useEffect(() => {
    if (active) {
      void cacheState().then(setCached).catch(() => {});
    } else if (ready) {
      const idle = window.setTimeout(release, 90000);
      return () => window.clearTimeout(idle);
    }
  }, [active, ready, progress === null]);

  useEffect(() => () => {
    task.current?.abort();
    void engine.current?.close();
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
    });
    if (active && ready && !pending) input.current?.focus({ preventScroll: true });
    return () => cancelAnimationFrame(frame);
  }, [active, ready, pending, turns]);

  async function activate() {
    if (task.current) return;
    const controller = new AbortController();
    task.current = controller;
    setError(false);
    setProgress(0);
    try {
      const { LocalCV } = await import("./ragEngine");
      controller.signal.throwIfAborted();
      engine.current = new LocalCV();
      await engine.current.start(lang, controller.signal, setProgress);
      controller.signal.throwIfAborted();
      setReady(true);
    } catch {
      release();
      setError(!controller.signal.aborted);
    } finally {
      task.current = undefined;
      setProgress(null);
    }
  }

  async function ask(value: string) {
    const query = value.trim();
    if (!query || !engine.current || task.current) return;
    const controller = new AbortController();
    task.current = controller;
    setPending(query);
    setQuestion("");
    setError(false);
    try {
      const answer = await engine.current.ask(query, mode, lang, controller.signal, turns);
      controller.signal.throwIfAborted();
      remember([...turns, { question: query, ...answer }]);
    } catch {
      setQuestion(query);
      setError(!controller.signal.aborted);
    } finally {
      task.current = undefined;
      setPending("");
    }
  }

  async function remove() {
    release();
    setError(false);
    await clearModels();
    setCached("empty");
  }

  return <>
    <button className="button ask-open" type="button" aria-haspopup="dialog"
      onClick={() => { modal.current?.showModal(); setActive(true); }}>
      <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20" aria-hidden="true">
        <path fillRule="evenodd" d="M2 1h16v2h2v11h-2v2H8v2H6v2H4v-4H2v-2H0V3h2zm0 2v11h16V3zM4 8h2v2H4zm5 0h2v2H9zm5 0h2v2h-2z"/>
      </svg>{t.open}
    </button>
    <dialog ref={modal} className="ask" aria-labelledby="ask-title" onClose={() => {
      task.current?.abort();
      setActive(false);
    }}>
      <header>
        <span className="sprite player stage-3" aria-hidden="true" />
        <div><h2 id="ask-title">{t.title}</h2><small>WASM · E5 + Qwen3</small></div>
        <button type="button" aria-label={t.close} onClick={() => modal.current?.close()}>×</button>
      </header>
      {!ready ? <div className="ask-intro">
        <h3>{t.intro}</h3>
        <p>{t.help}</p>
        <p className="ask-private">{t.privacy}</p>
        <p>{cached === "ready" ? t.cached : t.size}</p>
        {error && <p role="alert">{t.error}</p>}
        {progress !== null ? <>
          <div role="status">{typeof progress === "number" ? t.download + " · " + progress + "%" : t[progress]}</div>
          <progress aria-label={t.download} max={100} value={typeof progress === "number" ? progress : undefined} />
          <button type="button" className="button" onClick={() => task.current?.abort()}>{t.cancel}</button>
        </> : <button type="button" className="button ask-action" onClick={activate}>
          {error ? t.retry : cached === "ready" ? t.resume : t.start}
        </button>}
      </div> : <>
        <div className="ask-feed" ref={feed} role="log">
          {!turns.length && !pending && <div className="ask-examples">
            <h3>{t.intro}</h3>
            {t.examples.map(q => <button key={q} type="button" onClick={() => ask(q)}>{q}</button>)}
          </div>}
          {turns.map((turn, i) => <article key={i}>
            <p className="ask-query" dir="auto">{turn.question}</p>
            <p className="ask-reply" lang={turn.lang}>{turn.text}</p>
            {!!turn.sources.length && <details>
              <summary>{t.sources} · {turn.sources.map(s => s.title.split(" · ")[0]).join(", ")}</summary>
              {turn.sources.map((s, j) => <div key={j} lang={turn.lang}><b>{s.title}</b><p>{s.facts.join(" ")}</p></div>)}
            </details>}
          </article>)}
          {pending && <><p className="ask-query">{pending}</p><p role="status">{t.thinking}</p></>}
          {error && <p role="alert">{t.failed}</p>}
        </div>
        <form onSubmit={event => { event.preventDefault(); void ask(question); }}>
          <div className="ask-row">
            <select aria-label={t.language} value={mode} disabled={!!pending}
              onChange={event => setMode(event.target.value as typeof mode)}>
              <option value="auto">Auto</option><option value="es">ES</option><option value="en">EN</option>
            </select>
            <input ref={input} aria-label={t.placeholder} placeholder={t.placeholder} autoComplete="off"
              maxLength={300} value={question} onChange={event => setQuestion(event.target.value)} />
            {pending ? <button type="button" className="button" onClick={() => task.current?.abort()}>{t.cancel}</button>
              : <button className="button ask-action" disabled={!question.trim()}>{t.ask}</button>}
          </div>
          <small>{temporary ? t.temporary : t.note}</small>
        </form>
      </>}
      <footer>
        <a href="/ai-licenses.txt" target="_blank" rel="noopener noreferrer">{t.licenses}</a>
        {!!turns.length && !pending && progress === null && <button type="button" onClick={() => { remember([]); setQuestion(""); }}>{t.reset}</button>}
        {cached !== "empty" && !pending && progress === null && <button type="button" onClick={remove}>{t.storage}</button>}
      </footer>
    </dialog>
  </>;
}
