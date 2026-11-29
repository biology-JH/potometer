import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Leaf,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

interface FigureProps {
  src: string;
  alt: string;
  caption: string;
}

function ProtocolFigure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="protocol-figure">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function StudentProtocol() {
  return (
    <div className="protocol-site">
      <header className="protocol-hero" aria-labelledby="protocol-title">
        <img
          className="protocol-hero-image"
          src="/protocol-images/header-leaf-detail.png"
          alt="Close-up of a green leaf surface"
        />
        <div className="protocol-hero-shade" />
        <div className="protocol-hero-copy">
          <p className="protocol-hero-eyebrow"><span /> IB BIOLOGY · B3.1 GAS EXCHANGE</p>
          <h1 id="protocol-title">Student<br /><em>protocol.</em></h1>
          <p>Bubble potometer · Transpiration investigation</p>
          <div className="protocol-download-actions">
            <a className="protocol-hero-download" href="/downloads/IB_Biology_B3.1_Potometer_Worksheet.pdf" download>
              English worksheet (PDF) <span aria-hidden="true">↓</span>
            </a>
            <a className="protocol-hero-download protocol-hero-download-secondary" href="/downloads/IB_Biology_B3.1_Potometer_Worksheet_Bilingual_TC.pdf" download>
              Bilingual · 繁體中文版 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </header>

      <nav className="protocol-nav" aria-label="Student protocol navigation">
        <a href="/" className="protocol-back"><ArrowLeft size={17} /> Back to the simulation</a>
        <a href="#how-to-use" className="protocol-jump">JUMP TO THE STEPS <span aria-hidden="true">↓</span></a>
      </nav>

      <main className="protocol-content">
        <section className="protocol-objectives" aria-labelledby="objectives-title">
          <div className="protocol-section-heading">
            <p className="protocol-kicker">YOUR INVESTIGATION</p>
            <h2 id="objectives-title">What · Why · How</h2>
          </div>
          <div className="protocol-objective-grid">
            <article className="protocol-objective-card">
              <span className="protocol-objective-label">WHAT</span>
              <h3>Compare plant water uptake</h3>
              <p>Change light, temperature, wind, humidity or plant profile.</p>
            </article>
            <article className="protocol-objective-card">
              <span className="protocol-objective-label">WHY</span>
              <h3>Connect gas exchange and water loss</h3>
              <p>Explain how stomata affect water movement. Uptake is a proxy for transpiration.</p>
            </article>
            <article className="protocol-objective-card">
              <span className="protocol-objective-label">HOW</span>
              <h3>Measure, graph, compare</h3>
              <p>Log cumulative distance, find a steady slope, and compare fair trials.</p>
            </article>
          </div>
          <div className="protocol-proxy-note" role="note">
            <Droplets size={21} aria-hidden="true" />
            <p><strong>Measure water uptake.</strong> A potometer estimates transpiration; it does not directly measure water vapour lost by leaves.</p>
          </div>
        </section>

        <nav className="protocol-toc" aria-label="On this page">
          <a href="#how-to-use">1. How to use</a>
          <a href="#logbook">2. Logbook</a>
          <a href="#processing">3. Data processing</a>
          <a href="#graphing">4. Graphing</a>
        </nav>

        <section className="protocol-section" id="how-to-use" aria-labelledby="how-to-use-title">
          <div className="protocol-section-heading">
            <p className="protocol-kicker">01 · SET UP AND RUN</p>
            <h2 id="how-to-use-title">How to use the simulation</h2>
          </div>
          <ol className="protocol-short-list">
            <li><strong>Choose a profile and radius.</strong> Select Mesophyte or Xerophyte. Set radius to 0.2–1.0 mm (default 0.5 mm); keep it fixed across comparisons.</li>
            <li><strong>Set the conditions.</strong> Temperature 10–40°C · Light 0–100% · Wind 0–10 m/s · Humidity 10–90%. Change one factor; hold the rest constant.</li>
            <li><strong>Reset valve, then Start.</strong> Begin at 0 mm. Log time and cumulative distance every 30 seconds. Use the info icons to review each factor.</li>
            <li><strong>Pause at your End point.</strong> There is no End button—Pause marks the endpoint. Log the final reading; export CSV before Clear. Reset the valve only between full trials.</li>
          </ol>
          <div className="protocol-control-note" role="note">
            <span><Play size={16} /> Start = run or resume</span>
            <span><Pause size={16} /> Pause = stop / End</span>
            <span><RotateCcw size={16} /> Reset stopwatch = time + reference; bubble stays</span>
            <span><Droplets size={16} /> Reset valve = bubble to 0 mm</span>
          </div>
          <p className="protocol-brief-note">Reset stopwatch does not move the bubble; it sets a new timing and distance reference. For a new condition, use Reset valve.</p>
          <ProtocolFigure
            src="/protocol-images/apparatus-overview-wide.png"
            alt="Plant shoot, capillary tube, air bubble, ruler and water reservoir"
            caption="Track the bubble from the reservoir-side 0 mm mark toward the shoot."
          />
        </section>

        <section className="protocol-section" id="logbook" aria-labelledby="logbook-title">
          <div className="protocol-section-heading">
            <p className="protocol-kicker">02 · RECORD EVERY 30 SECONDS</p>
            <h2 id="logbook-title">Data collection · the logbook</h2>
            <p>Write the bubble’s cumulative distance from the original 0 mm mark.</p>
          </div>
          <div className="protocol-callout protocol-callout-green" role="note">
            <CheckCircle2 size={22} aria-hidden="true" />
            <p><strong>Never reset the bubble between readings.</strong> Interval distance = current cumulative distance − previous cumulative distance. Interval rate = interval distance ÷ 0.5 min.</p>
          </div>
          <div className="protocol-table-wrap" role="region" aria-label="Scrollable blank student data matrix" tabIndex={0}>
            <table className="protocol-log-table">
              <thead>
                <tr><th>Time (min/sec)</th><th>Cumulative Distance (mm)</th><th>Interval Distance (mm)</th><th>Interval Rate (mm/min)</th></tr>
              </thead>
              <tbody>
                {["00:00", "00:30", "01:00", "01:30", "02:00", "02:30"].map((time) => (
                  <tr key={time}><td>{time}</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="protocol-brief-note">Read one row every 30 seconds. Keep the bubble at its original 0 mm reference for the entire condition trial.</p>
        </section>

        <section className="protocol-section" id="processing" aria-labelledby="processing-title">
          <div className="protocol-section-heading">
            <p className="protocol-kicker">03 · FIND THE STABLE RATE</p>
            <h2 id="processing-title">Data processing</h2>
          </div>
          <div className="protocol-method-card">
            <span className="protocol-method-number">1</span>
            <div><h3>Mark the warm-up</h3><p>The simulation has <strong>no acclimatization delay</strong>; its chosen rate starts immediately. If your teacher agrees, label the first 30 seconds an operational warm-up and exclude it consistently—not as a simulated plant response.</p></div>
          </div>
          <div className="protocol-method-card">
            <span className="protocol-method-number">2</span>
            <div><h3>Choose steady-state Start and End</h3><p>Compare consecutive 30-second interval rates. Select a section where rates are approximately constant. Record time and cumulative distance at Start and End; use Pause to stop at the endpoint.</p></div>
          </div>
          <div className="protocol-method-card">
            <span className="protocol-method-number">3</span>
            <div><h3>Calculate linear rate</h3><p>Convert time to minutes, then subtract the Start values from the End values:</p><div className="protocol-equation">Rate (mm/min) = (Distance at End − Distance at Start) ÷ (Time at End − Time at Start)</div></div>
          </div>
          <details className="protocol-advanced">
            <summary>Advanced · convert to volumetric uptake</summary>
            <p>For radius <code>r</code> and distance change <code>d</code>: <code>V = π × r² × d</code> (mm³). Volumetric rate = <code>π × r² × linear rate</code> (mm³/min). At <code>r = 0.5 mm</code>, area = <code>0.7854 mm²</code>.</p>
          </details>
        </section>

        <section className="protocol-section" id="graphing" aria-labelledby="graphing-title">
          <div className="protocol-section-heading">
            <p className="protocol-kicker">04 · SHOW THE PATTERN</p>
            <h2 id="graphing-title">Graphing requirements</h2>
          </div>
          <div className="protocol-graph-grid">
            <article className="protocol-graph-card">
              <span className="protocol-graph-label">VISUAL A</span>
              <h3>Progress over time</h3>
              <p>Multi-line scatter/line plot. One series per tested condition.</p>
              <dl><div><dt>X-axis</dt><dd>Time (min)</dd></div><div><dt>Y-axis</dt><dd>Cumulative distance (mm)</dd></div></dl>
              <p>Label each condition. Compare slope gradients; a steeper line means faster modeled uptake.</p>
            </article>
            <article className="protocol-graph-card protocol-graph-card-dark">
              <span className="protocol-graph-label">VISUAL B</span>
              <h3>Condition comparison</h3>
              <p>Bar chart of final steady-state rates.</p>
              <dl><div><dt>X-axis</dt><dd>Environmental condition and tested value</dd></div><div><dt>Y-axis</dt><dd>Rate (mm/min)</dd></div></dl>
              <p>Use grouped bars for plant profiles. Keep the window and other settings consistent.</p>
            </article>
          </div>
          <div className="protocol-science-note" role="note">
            <Leaf size={22} aria-hidden="true" />
            <p><strong>Interpret with care.</strong> A potometer measures water uptake, not leaf water-vapour loss. Model responses are illustrative, not calibrated to a species.</p>
          </div>
        </section>

        <section className="protocol-sources" aria-labelledby="protocol-sources-title">
          <h2 id="protocol-sources-title">Further reading</h2>
          <a href="https://www.biologyforlife.com/gasexchange.html" target="_blank" rel="noreferrer">IB Biology B3.1 · Gas Exchange <ArrowUpRight size={15} /></a>
          <a href="https://passel2.unl.edu/view/lesson/c242ac4fbaaf/6" target="_blank" rel="noreferrer">University of Nebraska–Lincoln · Transpiration <ArrowUpRight size={15} /></a>
          <a href="https://doi.org/10.1525/abt.2017.79.3.238" target="_blank" rel="noreferrer">Pawar · Potometer measurement <ArrowUpRight size={15} /></a>
        </section>

        <div className="protocol-author-credit">
          <img src="/assets/giraffe-credit.gif" alt="" width={50} height={50} />
          <strong>Created by Ms. Joyce Ho</strong>
        </div>

        <div className="protocol-end-link"><a href="/" className="protocol-back"><ArrowLeft size={17} /> Return to the simulation</a><span>IB BIOLOGY · B3.1 GAS EXCHANGE</span></div>
      </main>
    </div>
  );
}

export default StudentProtocol;
