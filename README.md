# Bubble Potometer Lab

An interactive biology teaching simulation that models water uptake through a bubble potometer and presents the result as an apparent transpiration proxy.

## Project layout

- `src/model.ts` contains the simplified temperature, light, wind, humidity, and plant-profile response model.
- `src/App.tsx` provides stateful environmental controls, the stopwatch, radius control, calculations, CSV export, and trial log.
- `src/Apparatus.tsx` draws the shoot, airtight connector, capillary, ruler, moving bubble, and reservoir as accessible SVG.
- `src/styles.css` defines the responsive laboratory interface.
- `public/manus-routes.json` declares the single-page route.

## Scientific references

- [University of Nebraska–Lincoln, Factors Affecting Rates of Transpiration](https://passel2.unl.edu/view/lesson/c242ac4fbaaf/6)
- [Botany LibreTexts, Transpiration](https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)/04%3A_Plant_Physiology_and_Regulation/4.05%3A_Transport/4.5.01%3A_Water_Transport/4.5.1.02%3A_Transpiration)
- [Biology LibreTexts, Adaptations to Water Availability](https://bio.libretexts.org/Bookshelves/Botany/A_Photographic_Atlas_for_Botany_(Morrow)/13%3A_Leaves/13.03%3A_Eudicot_Leaves/13.3.01%3A_Adaptations_to_Water_Availability)
- [Pawar, Measuring Transpiration with a Simple Low-Cost, Single-Leaf Potometer](https://doi.org/10.1525/abt.2017.79.3.238)

The response curves are illustrative and not fitted to a named species. A potometer measures water uptake; it does not directly measure vapor loss from the leaf.
