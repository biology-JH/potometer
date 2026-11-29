import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Download,
  Droplets,
  FlaskConical,
  Info,
  Leaf,
  Pause,
  Play,
  RotateCcw,
  Sprout,
  Sun,
  Thermometer,
  Timer,
  Trash2,
  Wind,
} from "lucide-react";
import { Apparatus } from "./Apparatus";
import { StudentProtocol } from "./StudentProtocol";
import {
  calculateUptakeRate,
  DEFAULT_CONDITIONS,
  DEFAULT_RADIUS_MM,
  formatDistance,
  formatRate,
  MAX_DISTANCE_MM,
  type Conditions,
  type PlantType,
} from "./model";

interface Trial {
  id: number;
  elapsedMinutes: number;
  distanceMm: number;
  volumeMm3: number;
  rateMm3PerMin: number;
  plant: PlantType;
  conditions: Conditions;
  radiusMm: number;
}

type SliderIcon = typeof Thermometer;

const sliderHelp = {
  temperature:
    "Warmer air increases evaporative demand. Above the illustrative stress threshold, stomata close and the modeled rate falls.",
  light:
    "Light opens stomata so carbon dioxide can enter for photosynthesis. The response plateaus as stomata approach full opening.",
  wind:
    "Moving air removes humid air from the leaf boundary layer. This shortens the diffusion path for water vapor.",
  humidity:
    "Higher relative humidity reduces the water-vapor gradient from the leaf interior to the air, so uptake falls.",
};

interface RangeControlProps {
  id: string;
  label: string;
  icon: SliderIcon;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  hint: string;
  disabled: boolean;
  onChange: (value: number) => void;
}

function RangeControl({
  id,
  label,
  icon: Icon,
  value,
  min,
  max,
  step,
  unit,
  hint,
  disabled,
  onChange,
}: RangeControlProps) {
  const tooltipId = `${id}-help`;
  const displayedValue = id === "wind" ? value.toFixed(1) : String(value);

  return (
    <div className="range-control">
      <div className="range-heading">
        <div className="range-name">
          <span className={`range-icon range-icon-${id}`}><Icon size={15} strokeWidth={2} /></span>
          <label htmlFor={id}>{label}</label>
          <button
            className="info-trigger"
            type="button"
            aria-label={`About ${label.toLowerCase()}`}
            aria-describedby={tooltipId}
          >
            <Info size={13} />
            <span className="tooltip" id={tooltipId} role="tooltip">{hint}</span>
          </button>
        </div>
        <output className="range-output" htmlFor={id}>{displayedValue}<span>{unit}</span></output>
      </div>
      <input
        id={id}
        className={`range-input range-${id}`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.currentTarget.value))}
        aria-label={`${label}: ${displayedValue} ${unit}`}
        style={{ "--range-progress": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
      <div className="range-scale"><span>{min}{unit}</span><span>{max}{unit}</span></div>
    </div>
  );
}

function BrandMark() {
  return (
    <div className="brand-lockup" aria-label="Fieldwork biology lab">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M18 29V10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18 18C12 18 8 14 8 9c6 0 10 3 10 9Z" fill="currentColor" opacity=".85" />
          <path d="M18 23c0-6 4-10 10-10 0 6-4 10-10 10Z" fill="currentColor" />
          <path d="M12 29h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="18" cy="6" r="2" fill="#d9b872" />
        </svg>
      </span>
      <span className="brand-type"><strong>FIELDWORK</strong><small>BIOLOGY LAB</small></span>
    </div>
  );
}

function formatStopwatch(elapsedMs: number) {
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  const hundredths = Math.floor((elapsedMs % 1000) / 10).toString().padStart(2, "0");
  return { main: `${minutes}:${seconds}`, hundredths };
}

function escapeCsv(value: string | number) {
  const text = String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function SimulationLab() {
  const [conditions, setConditions] = useState<Conditions>(DEFAULT_CONDITIONS);
  const [plant, setPlant] = useState<PlantType>("mesophyte");
  const [radiusMm, setRadiusMm] = useState(DEFAULT_RADIUS_MM);
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [distanceMm, setDistanceMm] = useState(0);
  const distanceRef = useRef(0);
  const [intervalStartMm, setIntervalStartMm] = useState(0);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [message, setMessage] = useState("Ready when you are. Start the stopwatch to begin the run.");

  const model = useMemo(() => calculateUptakeRate(conditions, plant), [conditions, plant]);
  const areaMm2 = Math.PI * radiusMm ** 2;
  const intervalDistance = Math.max(0, distanceMm - intervalStartMm);
  const currentVolume = areaMm2 * intervalDistance;
  const stopwatch = formatStopwatch(elapsedMs);
  const elapsedMinutes = elapsedMs / 60_000;
  const averageRate = elapsedMinutes > 0 ? currentVolume / elapsedMinutes : 0;
  const heatStressed = conditions.temperature > model.stressThreshold;

  useEffect(() => {
    if (!running) return undefined;
    let frameId = 0;
    let previousFrame: number | null = null;

    const animate = (now: number) => {
      if (previousFrame === null) previousFrame = now;
      const deltaMs = Math.min(now - previousFrame, 120);
      previousFrame = now;

      setElapsedMs((current) => current + deltaMs);
      const nextDistance = Math.min(
        MAX_DISTANCE_MM,
        distanceRef.current + (model.rate / areaMm2) * (deltaMs / 60_000),
      );
      distanceRef.current = nextDistance;
      setDistanceMm(nextDistance);

      if (nextDistance >= MAX_DISTANCE_MM) {
        setRunning(false);
        setMessage("The bubble reached the end of the calibrated tube. Reset the valve for another run.");
        return;
      }
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [running, model.rate, areaMm2]);

  const startNewTimedInterval = () => {
    if (elapsedMs > 0) {
      setIntervalStartMm(distanceMm);
      setElapsedMs(0);
      setMessage("Settings changed. The stopwatch interval reset at the bubble’s current position so the next log isolates these conditions.");
    } else {
      setMessage("Settings updated. Start the stopwatch to measure this setup.");
    }
  };

  const updateCondition = (key: keyof Conditions, value: number) => {
    setConditions((current) => ({ ...current, [key]: value }));
    startNewTimedInterval();
  };

  const updatePlant = (nextPlant: PlantType) => {
    if (nextPlant === plant) return;
    setPlant(nextPlant);
    startNewTimedInterval();
  };

  const handlePlantKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextPlant: PlantType | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "End") {
      nextPlant = "xerophyte";
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "Home") {
      nextPlant = "mesophyte";
    }
    if (nextPlant) {
      event.preventDefault();
      updatePlant(nextPlant);
      document.getElementById(`plant-${nextPlant}`)?.focus();
    }
  };

  const resetValve = () => {
    setRunning(false);
    distanceRef.current = 0;
    setDistanceMm(0);
    setIntervalStartMm(0);
    setElapsedMs(0);
    setMessage("Valve reset. Bubble is back at 0 mm and the stopwatch is ready.");
  };

  const resetStopwatch = () => {
    setRunning(false);
    setElapsedMs(0);
    setIntervalStartMm(distanceMm);
    setMessage("Stopwatch reset. The next logged distance starts from the bubble’s current position.");
  };

  const changeRadius = (nextRadius: number) => {
    setRunning(false);
    setRadiusMm(nextRadius);
    distanceRef.current = 0;
    setDistanceMm(0);
    setIntervalStartMm(0);
    setElapsedMs(0);
    setMessage("Tube radius changed. The bubble and stopwatch were reset so the new geometry is consistent.");
  };

  const logTrial = () => {
    if (elapsedMinutes <= 0) {
      setMessage("Start the stopwatch and allow time to pass before logging a measurement.");
      return;
    }
    const trial: Trial = {
      id: Date.now(),
      elapsedMinutes,
      distanceMm: intervalDistance,
      volumeMm3: currentVolume,
      rateMm3PerMin: averageRate,
      plant,
      conditions: { ...conditions },
      radiusMm,
    };
    setTrials((current) => [trial, ...current]);
    setMessage(`Trial logged: ${formatDistance(intervalDistance, 2)} mm over ${elapsedMinutes.toFixed(2)} min.`);
  };

  const exportCsv = () => {
    const header = ["Time (min)", "Distance (mm)", "Volume (mm³)", "Apparent uptake rate (mm³/min)", "Plant", "Temperature (°C)", "Light (%)", "Wind (m/s)", "Relative humidity (%)", "Radius (mm)"];
    const rows = trials.map((trial) => [
      trial.elapsedMinutes.toFixed(4),
      trial.distanceMm.toFixed(3),
      trial.volumeMm3.toFixed(3),
      trial.rateMm3PerMin.toFixed(3),
      trial.plant,
      trial.conditions.temperature,
      trial.conditions.light,
      trial.conditions.wind.toFixed(1),
      trial.conditions.humidity,
      trial.radiusMm.toFixed(1),
    ]);
    const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "potometer-trials.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <BrandMark />
        <div className="topbar-right">
          <span className="course-label"><span className="course-pip" /> IB BIOLOGY <span className="course-divider">/</span> B3.1</span>
          <a className="topbar-index topbar-protocol-link" href="/student-protocol/">STUDENT PROTOCOL</a>
        </div>
      </header>

      <main className="page-main">
        <figure className="simulation-header-figure">
          <img src="/manus-storage/simulation-header-clean_d8c17c41.png" alt="A young green plant growing above a bright band of foliage" className="simulation-header-image" fetchPriority="high" />
          <div className="simulation-header-shade" aria-hidden="true" />
          <figcaption className="simulation-header-copy">
            <span className="simulation-header-eyebrow">IB BIOLOGY · B3.1 GAS EXCHANGE</span>
            <h1 id="page-title">Transpiration,<br /><em>in motion.</em></h1>
          </figcaption>
        </figure>
        <section className="intro-band" aria-label="Potometer simulation overview">
          <div className="intro-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> WATER UPTAKE AS A TRANSPIRATION PROXY</p>
            <p className="intro-description">Investigate leaf gas exchange with a bubble potometer. Change the conditions and track water uptake—an indirect estimate of transpiration.</p>
            <a className="intro-protocol-link" href="/student-protocol/">Open the student protocol <span aria-hidden="true">→</span></a>
            <div className="intro-download-actions">
              <a className="intro-worksheet-link" href="/downloads/IB_Biology_B3.1_Potometer_Worksheet.pdf" download>English worksheet PDF <span aria-hidden="true">↓</span></a>
              <a className="intro-worksheet-link" href="/downloads/IB_Biology_B3.1_Potometer_Worksheet_Bilingual_TC.pdf" download>Bilingual · 繁體中文版 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="protocol-stamp" aria-label="IB Biology B3.1 gas exchange, bubble potometer practical">
            <span className="stamp-ring"><Droplets size={21} strokeWidth={1.6} /></span>
            <div><small>FIELD LAB · B3.1</small><strong>Gas exchange</strong><span>TRANSPIRATION STUDY</span></div>
          </div>
        </section>

        <section className="workbench-grid" aria-label="Potometer simulation workbench">
          <aside className="control-panel panel-card" aria-labelledby="conditions-heading">
            <div className="section-heading control-heading">
              <div><span className="section-kicker">01 · EXPERIMENT INPUTS</span><h2 id="conditions-heading">Set the conditions</h2></div>
              <span className="settings-chip"><Activity size={13} /> LIVE</span>
            </div>

            <div className="plant-picker">
              <div className="picker-label"><span>Plant profile</span><span className="info-inline" title="The two profiles compare a typical mesophyte with an illustrative water-conserving xerophyte."><Info size={12} /></span></div>
              <div className="plant-options" role="radiogroup" aria-label="Plant profile">
                <button id="plant-mesophyte" type="button" role="radio" aria-checked={plant === "mesophyte"} tabIndex={plant === "mesophyte" ? 0 : -1} disabled={running} onKeyDown={handlePlantKeyDown} className={`plant-option ${plant === "mesophyte" ? "selected" : ""}`} onClick={() => updatePlant("mesophyte")}>
                  <span className="plant-option-icon"><Leaf size={17} /></span><span><strong>Mesophyte</strong><small>Standard response</small></span><span className="radio-dot" />
                </button>
                <button id="plant-xerophyte" type="button" role="radio" aria-checked={plant === "xerophyte"} tabIndex={plant === "xerophyte" ? 0 : -1} disabled={running} onKeyDown={handlePlantKeyDown} className={`plant-option ${plant === "xerophyte" ? "selected" : ""}`} onClick={() => updatePlant("xerophyte")}>
                  <span className="plant-option-icon xerophyte-icon"><Sprout size={17} /></span><span><strong>Xerophyte</strong><small>Water conserving</small></span><span className="radio-dot" />
                </button>
              </div>
              <p className="plant-note">{plant === "xerophyte" ? "A drought-adapted archetype: sunken stomata and a thick cuticle lower baseline loss; a higher heat threshold illustrates tolerance, not a species-specific rule." : "A typical mesophyte provides the standard response curve for comparing environmental factors."}</p>
            </div>

            <div className="slider-section-label"><span>ABIOTIC FACTORS</span><span>{running ? "PAUSE TO EDIT" : elapsedMs > 0 ? "EDITING RESETS RUN" : "READY TO ADJUST"}</span></div>
            <p className="setting-note">Pause to edit. Changing a condition starts a fresh timed interval and keeps the bubble position.</p>
            <div className="range-list">
              <RangeControl id="temperature" label="Temperature" icon={Thermometer} value={conditions.temperature} min={10} max={40} step={1} unit="°C" hint={sliderHelp.temperature} disabled={running} onChange={(value) => updateCondition("temperature", value)} />
              <RangeControl id="light" label="Light intensity" icon={Sun} value={conditions.light} min={0} max={100} step={1} unit="%" hint={sliderHelp.light} disabled={running} onChange={(value) => updateCondition("light", value)} />
              <RangeControl id="wind" label="Wind speed" icon={Wind} value={conditions.wind} min={0} max={10} step={0.1} unit=" m/s" hint={sliderHelp.wind} disabled={running} onChange={(value) => updateCondition("wind", value)} />
              <RangeControl id="humidity" label="Relative humidity" icon={Droplets} value={conditions.humidity} min={10} max={90} step={1} unit="%" hint={sliderHelp.humidity} disabled={running} onChange={(value) => updateCondition("humidity", value)} />
            </div>

            <div className="model-readout">
              <div className="model-readout-head"><span className="model-readout-icon"><Activity size={15} /></span><span>MODELED WATER UPTAKE</span><button type="button" className="info-trigger info-trigger-dark" aria-label="About the live model" aria-describedby="model-help"><Info size={13} /><span className="tooltip" id="model-help" role="tooltip">An illustrative relative response model. Potometer output is an estimate of water uptake, not direct vapor loss from the leaf.</span></button></div>
              <div className="model-rate-line"><strong>{formatRate(model.rate)}</strong><span>mm³ / min</span><span className="live-indicator">LIVE</span></div>
              <div className="model-status">{heatStressed ? <><span className="heat-dot" /> Heat stress is reducing modeled stomatal conductance.</> : <><span className="status-dot" /> Conditions are shaping the current rate.</>}</div>
            </div>
          </aside>

          <div className="right-column">
            <section className="stopwatch-panel panel-card" aria-label="Stopwatch and capillary settings">
              <div className="stopwatch-title"><span className="stopwatch-icon"><Timer size={16} /></span><div><small>RUN TIMER</small><strong>Stopwatch</strong></div></div>
              <div className="digital-time" aria-live="off"><span>{stopwatch.main}</span><small>.{stopwatch.hundredths}</small></div>
              <div className="time-reading"><span>ELAPSED TIME</span><strong>{elapsedMinutes.toFixed(2)} <small>min</small></strong></div>
              <div className="stopwatch-actions">
                <button className="button button-primary start-button" type="button" onClick={() => { setMessage("Stopwatch running. Bubble movement follows the live uptake estimate."); setRunning(true); }} disabled={running || distanceMm >= MAX_DISTANCE_MM} aria-label="Start stopwatch">
                  <Play size={14} fill="currentColor" /> Start
                </button>
                <button className="button button-light" type="button" onClick={() => { setRunning(false); setMessage("Run paused. Adjust the conditions, then start again to continue."); }} disabled={!running} aria-label="Pause stopwatch">
                  <Pause size={14} fill="currentColor" /> Pause
                </button>
                <button className="icon-button" type="button" onClick={resetStopwatch} aria-label="Reset stopwatch to zero and start a new timed interval" title="Reset stopwatch"><RotateCcw size={15} /></button>
              </div>
              <div className="stopwatch-divider" />
              <div className="radius-control">
                <div className="radius-label"><span>CAPILLARY INTERNAL RADIUS</span><button type="button" className="info-trigger info-trigger-small" aria-label="About capillary radius" aria-describedby="radius-help"><Info size={12} /><span className="tooltip" id="radius-help" role="tooltip">Volume uses the circular capillary cross-section: V = π × r² × distance. Changing radius resets the current run to keep geometry consistent.</span></button></div>
                <div className="radius-value"><strong>r = {radiusMm.toFixed(1)} mm</strong><span>V = πr²d</span></div>
                <input className="range-input radius-input" type="range" min="0.2" max="1.0" step="0.1" value={radiusMm} onChange={(event) => changeRadius(Number(event.currentTarget.value))} aria-label={`Capillary radius ${radiusMm.toFixed(1)} millimetres`} style={{ "--range-progress": `${((radiusMm - 0.2) / 0.8) * 100}%` } as React.CSSProperties} />
                <div className="range-scale"><span>0.2 mm</span><span>1.0 mm</span></div>
              </div>
            </section>

            <section className="apparatus-panel panel-card" aria-labelledby="apparatus-heading">
              <div className="section-heading apparatus-heading">
                <div><span className="section-kicker">02 · APPARATUS</span><h2 id="apparatus-heading">Bubble potometer</h2></div>
                <span className="bench-tag"><span className="bench-led" /> BENCH VIEW</span>
              </div>
              <div className="bench-meta"><span>Distance from reservoir-side 0 mm mark</span><strong>{formatDistance(distanceMm)} <small>mm</small></strong></div>
              <Apparatus distanceMm={distanceMm} plant={plant} onResetValve={resetValve} />
              <div className="bench-caption"><span><span className="caption-key" /> Bubble travel ← toward shoot</span><span>0 mm · reservoir &nbsp; 40 mm · shoot</span></div>
            </section>

            <section className="data-panel panel-card" aria-labelledby="data-heading">
              <div className="section-heading data-heading">
                <div><span className="section-kicker">03 · OBSERVATIONS</span><h2 id="data-heading">Trial log</h2></div>
                <div className="table-actions">
                  <button type="button" className="text-button" onClick={exportCsv} disabled={trials.length === 0}><Download size={14} /> Export CSV</button>
                  <button type="button" className="text-button clear-button" onClick={() => { setTrials([]); setMessage("Trial log cleared."); }} disabled={trials.length === 0}><Trash2 size={14} /> Clear</button>
                </div>
              </div>
              <div className="log-helper"><span className="helper-icon"><Info size={13} /></span><span>Log a timed run to calculate water uptake. The rate is averaged over the current stopwatch interval.</span><button className="button button-primary log-button" type="button" onClick={logTrial} disabled={elapsedMs < 1000}><FlaskConical size={14} /> Log data</button></div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>TRIAL</th><th>TIME<br /><small>min</small></th><th>DISTANCE<br /><small>mm</small></th><th>RADIUS<br /><small>mm</small></th><th>VOLUME<br /><small>mm³</small></th><th>APPARENT RATE<br /><small>mm³/min</small></th><th>PLANT</th><th>CONDITIONS</th></tr></thead>
                  <tbody>
                    {trials.length === 0 ? (
                      <tr><td colSpan={8} className="empty-row"><span className="empty-icon"><FlaskConical size={17} /></span><span>No observations yet</span><small>Start the stopwatch, then log your first trial.</small></td></tr>
                    ) : trials.map((trial, index) => (
                      <tr key={trial.id}>
                        <td className="trial-number">{String(trials.length - index).padStart(2, "0")}</td>
                        <td>{trial.elapsedMinutes.toFixed(2)}</td>
                        <td>{trial.distanceMm.toFixed(2)}</td>
                        <td>{trial.radiusMm.toFixed(1)}</td>
                        <td>{trial.volumeMm3.toFixed(3)}</td>
                        <td className="rate-cell">{trial.rateMm3PerMin.toFixed(3)}</td>
                        <td><span className={`plant-tag ${trial.plant}`}>{trial.plant === "mesophyte" ? "MESO" : "XERO"}</span></td>
                        <td><span className="conditions-cell">{trial.conditions.temperature}° · {trial.conditions.light}% · {trial.conditions.wind.toFixed(1)} m/s · {trial.conditions.humidity}% RH</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="log-equation"><span>V = πr²d</span><span>Rate = V ÷ elapsed time</span><span>Radius saved per trial</span></div>
            </section>
          </div>
        </section>

        <section className="learning-notes" aria-labelledby="interpretation-heading">
          <div className="learning-icon"><Info size={17} /></div>
          <div className="learning-copy">
            <div className="learning-heading"><span className="section-kicker">READ THE RESULT</span><h2 id="interpretation-heading">Uptake is a proxy—not the whole story.</h2></div>
            <p>A bubble potometer measures water absorbed by a shoot. Most absorbed water is transpired, but some may be retained or used, so uptake estimates rather than directly measures water-vapor loss. This model simplifies leaf and stomatal responses; the heat-stress threshold is illustrative, not universal.</p>
            <div className="source-links"><span>FURTHER READING</span><a href="https://www.biologyforlife.com/gasexchange.html" target="_blank" rel="noreferrer">IB Biology · B3.1 gas exchange</a><a href="https://passel2.unl.edu/view/lesson/c242ac4fbaaf/6" target="_blank" rel="noreferrer">UNL · factors affecting transpiration</a><a href="https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)/04%3A_Plant_Physiology_and_Regulation/4.05%3A_Transport/4.5.01%3A_Water_Transport/4.5.1.02%3A_Transpiration" target="_blank" rel="noreferrer">Botany LibreTexts · transpiration</a><a href="https://bio.libretexts.org/Bookshelves/Botany/A_Photographic_Atlas_for_Botany_(Morrow)/13%3A_Leaves/13.03%3A_Eudicot_Leaves/13.3.01%3A_Adaptations_to_Water_Availability" target="_blank" rel="noreferrer">LibreTexts · xerophyte leaf adaptations</a><a href="https://doi.org/10.1525/abt.2017.79.3.238" target="_blank" rel="noreferrer">Pawar · single-leaf potometer</a></div>
          </div>
          <div className="model-equation-card"><span>SIMPLIFIED RATE MODEL</span><strong>2.2 × fT × fL × fW × fVPD × fP</strong><small>Temperature · light · wind · vapor-pressure deficit · plant profile</small><small className="model-disclaimer">Illustrative relative response; not calibrated to a species.</small></div>
        </section>

        <div className="protocol-author-credit">
          <img src="/assets/giraffe-credit.gif" alt="" width={50} height={50} />
          <strong>Created by Ms. Joyce Ho</strong>
        </div>

        <div className="status-line" role="status" aria-live="polite"><span className="status-pulse" />{message}</div>
      </main>

      <footer className="page-footer"><BrandMark /><span>IB BIOLOGY · B3.1 GAS EXCHANGE</span><span className="footer-right">TRANSPIRATION <span>•</span> POTOMETER LAB</span></footer>
    </div>
  );
}

export default function App() {
  const route = window.location.pathname.replace(/\/+$/, "") || "/";
  return route === "/student-protocol" ? <StudentProtocol /> : <SimulationLab />;
}
