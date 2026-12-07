#!/usr/bin/env node
// Regenerates the isometric illustration partials in src/partials/.
// Edit the scene scripts here, never the generated SVGs by hand.
//   equipment.mjs       → equipment-illust.svg
//   studio.mjs          → studio-overview.svg, studio-inspect.svg
//   warehouse.mjs       → warehouse-route-scene.svg, warehouse-cover-scene.svg
import './equipment.mjs';
import './studio.mjs';
import './warehouse.mjs';
