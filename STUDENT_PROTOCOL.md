<img src="./public/protocol-images/header-leaf-detail.png" alt="Leaf detail for the IB Biology investigation" style="display:block;width:100%;max-width:1180px;height:auto;margin:0 auto 1rem;border-radius:12px;" />

# IB Biology B3.1 · Gas Exchange

## Student protocol: bubble potometer

### Learning objectives

**What:** Compare how abiotic conditions and plant profile affect modeled water uptake.

**Why:** Connect stomatal gas exchange with water loss. A potometer measures water uptake as a proxy, not leaf water-vapour loss directly.

**How:** Control one variable, log cumulative distance every 30 seconds, then compare steady-state slopes.

## 1. How to use the simulation

1. **Choose a profile and radius.** Select Mesophyte or Xerophyte. Set `r = 0.2–1.0 mm` (default `0.5 mm`) and keep it fixed across comparisons.
2. **Set conditions.** Temperature `10–40°C`; light `0–100%`; wind `0–10 m/s`; relative humidity `10–90%`. Change one factor; hold the others constant.
3. **Reset valve, then Start.** Begin at `0 mm`. Log elapsed time and cumulative distance at `00:30`, `01:00`, `01:30`, and every 30 seconds after.
4. **Pause at End.** The app has no End button; **Pause** marks the endpoint. Log the final reading, export CSV before **Clear**, and reset the valve only between full trials.

**Control reminder:** Start runs/resumes; Pause stops; Reset stopwatch resets time and the distance reference but does not move the bubble; Reset valve returns the bubble to zero. Use the info icons beside sliders for mechanism notes.

<img src="./public/protocol-images/apparatus-overview-wide.png" alt="Plant shoot connected to a capillary tube, bubble and reservoir" style="display:block;width:100%;max-width:100%;height:auto;margin:1rem auto;border-radius:12px;" />

## 2. Data collection · logbook

Record the bubble’s **cumulative distance from the original 0 mm mark** at every 30-second reading. **Never reset the bubble between readings.** Reset only between complete condition trials.

`Interval distance = current cumulative distance − previous cumulative distance`

`Interval rate = interval distance ÷ 0.5 min`

| Time (min/sec) | Cumulative Distance (mm) | Interval Distance (mm) | Interval Rate (mm/min) |
|---|---|---|---|
| 00:00 |  |  |  |
| 00:30 |  |  |  |
| 01:00 |  |  |  |
| 01:30 |  |  |  |
| 02:00 |  |  |  |
| 02:30 |  |  |  |

## 3. Data processing

1. **Acclimatization / warm-up:** The simulation has no delayed acclimatization response; its rate starts immediately. If your teacher agrees, label the first 30 seconds an *operational warm-up* and exclude it consistently. This is an analysis choice, not a modeled plant response.
2. **Steady-state window:** Compare consecutive 30-second interval rates. Select approximately constant rates. Record cumulative distance and time at the window’s **Start** and **End**; use **Pause** at the endpoint.
3. **Linear rate:** Convert time to minutes, then calculate:

   `Rate (mm/min) = (Distance at End − Distance at Start) / (Time at End − Time at Start)`

4. **Advanced · volumetric uptake:** For capillary radius `r` and distance change `d`, `V = π × r² × d` (mm³). Then `Volumetric rate (mm³/min) = π × r² × linear rate`. At `r = 0.5 mm`, area = `0.7854 mm²`.

## 4. Graphing requirements

### Visual A · Progress over time

Create a multi-line XY scatter/line plot. **X:** Time (min). **Y:** Cumulative distance (mm). Use one labelled series per condition. Compare slope gradients; a steeper slope means faster modeled water uptake.

### Visual B · Condition comparison

Create a categorical bar chart. **X:** Environmental condition and tested value. **Y:** Final steady-state rate (mm/min). Use grouped bars for Mesophyte and Xerophyte; keep the rate window and other settings consistent.

## Interpret with care

A potometer measures shoot water uptake, not water-vapour loss directly. The simulation’s rates and plant profiles are illustrative, not calibrated to a particular species.

### Further reading

- [IB Biology B3.1 · Gas Exchange](https://www.biologyforlife.com/gasexchange.html)
- [University of Nebraska–Lincoln · Transpiration factors](https://passel2.unl.edu/view/lesson/c242ac4fbaaf/6)
- [Pawar · Measuring transpiration with a potometer](https://doi.org/10.1525/abt.2017.79.3.238)
