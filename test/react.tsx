// The library in a page that React draws. The browser test bundles this and tries it, and the types test compiles it.
import type {} from "@phantamorphism/palette/react";
import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import type { UiPanel } from "@phantamorphism/palette";

function App() {
  const [tab, setTab] = useState("one"), [busy, setBusy] = useState(false), [said, setSaid] = useState<string[]>([]), [more, setMore] = useState(false), [wrong, setWrong] = useState(""), [who, setWho] = useState("me");
  const panel = useRef<UiPanel>(null);
  useEffect(() => { panel.current?.show(); }, []);
  return (
    <main className="ui">
      <ui-tabs selected={tab} onui-select={(e) => setTab(e.detail.value)}>
        <div role="tablist" aria-label="Parts">
          <button value="one">One</button>
          <button value="two">Two</button>
          {more && <button value="three">Three</button>}
        </div>
        <div data-tab="one">The first</div>
        <div data-tab="two">The second</div>
        {more && <div data-tab="three">The third</div>}
      </ui-tabs>
      <output id="tab">{tab}</output>
      <button className="ui-button" id="actions">Actions</button>
      <ui-menu for="actions">
        <button onClick={() => setMore(!more)}>{more ? "One less" : "One more"}</button>
        {more && <button onClick={() => setTab("three")}>Go to three</button>}
      </ui-menu>
      <ui-field error={wrong}>
        <label>Name</label>
        <input className="ui-input" id="name" onChange={(e) => setWrong(e.target.value === "main" ? "Taken" : "")} />
        {more && <small>Any name</small>}
      </ui-field>
      <ui-select><select className="ui-input" aria-label="Who" value={who} onChange={(e) => setWho(e.target.value)}><option value="me" data-ui-note="Nobody else">Only me</option><option value="all" data-ui-note="Later ones too">Everybody</option></select></ui-select>
      <output id="who">{who}</output>
      <button className="ui-button" id="facts">Facts</button>
      <ui-panel for="facts"><p>Two drafts</p></ui-panel>
      <ui-panel heading="Chat" ref={panel} flush>
        <ui-log label="Chat">{said.map((s, i) => <article className="ui-message ui-mine" key={i}><p>{s}</p></article>)}</ui-log>
        <ui-composer slot="footer" busy={busy} onui-send={(e) => { setSaid([...said, e.detail.text]); setBusy(true); }} onui-stop={() => setBusy(false)}><textarea aria-label="Message" /></ui-composer>
      </ui-panel>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
