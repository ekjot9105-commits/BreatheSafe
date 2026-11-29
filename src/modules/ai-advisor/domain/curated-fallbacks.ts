/**
 * @fileoverview Curated evidence-based fallback datasets for the AI Advisor module.
 * Serves verified routines, indoor hacks, and alternatives during network outages.
 */

import type { DailyRoutine, IndoorTip, SustainableAlternative } from './entities';

/** Curated offline fallback routines when AI service is unavailable. */
export const CURATED_FALLBACK_ROUTINES: readonly DailyRoutine[] = [
  {
    time: '06:30 AM – 08:30 AM',
    activity: 'Window Inversion Sealing & Indoor Stretching',
    description:
      'Keep doors and windows tightly closed during early morning temperature inversion when particulate smog stays trapped near the ground.',
    emissionLevel: 'low',
    tip: 'Avoid outdoor morning jogs; switch to indoor mat yoga.',
  },
  {
    time: '09:00 AM – 10:30 AM',
    activity: 'Electrified / Shared Public Transit Commute',
    description:
      'Choose electric metro or shared bus networks to bypass vehicular emissions while wearing a certified N95 particulate respirator.',
    emissionLevel: 'low',
    tip: 'Ensure your N95 respirator creates a snug, airtight seal over bridge and chin.',
  },
  {
    time: '12:30 PM – 02:00 PM',
    activity: 'Midday Filtered Ventilation Window',
    description:
      'If sun breaks through the thermal inversion, briefly ventilate rooms opposite main traffic arteries while running indoor filtration.',
    emissionLevel: 'low',
    tip: 'Use HEPA filtration while ventilating to capture residual incoming particles.',
  },
  {
    time: '05:30 PM – 07:30 PM',
    activity: 'Covered Evening Transit & Air Quality Tracking',
    description:
      'Plan home commute before secondary evening traffic smog peak. Check live AQI station monitors prior to departures.',
    emissionLevel: 'medium',
    tip: 'Keep car HVAC set to recirculation mode with cabin air filters.',
  },
  {
    time: '08:30 PM – 10:00 PM',
    activity: 'HEPA Bedroom Sweep & Overnight Air Quality Lock',
    description:
      'Run air purifiers in sleep areas on high 30 minutes before bed, then switch to quiet night mode with closed windows.',
    emissionLevel: 'low',
    tip: 'Maintain bedroom PM2.5 levels below 15 µg/m³ for restorative sleep.',
  },
];

/** Curated offline fallback indoor hacks. */
export const CURATED_FALLBACK_INDOOR_TIPS: readonly IndoorTip[] = [
  {
    title: 'DIY Corsi-Rosenthal Box Air Purifier',
    description:
      'Assemble a high-CADR, cost-effective air filtration unit using a standard box fan, four MERV 13 furnace filters, and duct tape.',
    difficulty: 'medium',
    effectiveness: 'high',
    items: ['20-inch box fan', '4 MERV 13 filters (20x20x1)', 'Cardboard shroud', 'Duct tape'],
  },
  {
    title: 'Inversion-Aware Ventilation Scheduling',
    description:
      'Never ventilate during dawn or dusk temperature inversions. Open windows only between 12:00 PM and 2:00 PM when atmospheric boundary layer is highest.',
    difficulty: 'easy',
    effectiveness: 'high',
    items: ['AQI monitoring app', 'Timer / calendar alert'],
  },
  {
    title: 'Induction Cooking & Forced Range-Hood Extraction',
    description:
      'Avoid burning biomass or unvented gas. Run exhaust hood at maximum whenever boiling or cooking to remove ultrafine nitrogen dioxide.',
    difficulty: 'easy',
    effectiveness: 'medium',
    items: ['Range exhaust hood', 'Splatter screen'],
  },
  {
    title: 'Window & Door Weather-Stripping',
    description:
      'Install silicone or foam weather seals around door jambs and window frames to eliminate outdoor smog infiltration gaps.',
    difficulty: 'easy',
    effectiveness: 'high',
    items: ['Self-adhesive weather-stripping', 'Door sweep'],
  },
  {
    title: 'High-Transpiration Natural Houseplants',
    description:
      'Incorporate Snake Plants (Sansevieria) and Peace Lilies in living areas to improve indoor humidity and support secondary VOC absorption.',
    difficulty: 'easy',
    effectiveness: 'medium',
    items: ['Sansevieria trifasciata', 'Peace Lily', 'Drainage saucer'],
  },
];

/** Curated offline fallback sustainable alternatives. */
export const CURATED_FALLBACK_ALTERNATIVES: readonly SustainableAlternative[] = [
  {
    currentPractice: 'Solo fossil fuel vehicle commute in peak traffic',
    alternative: 'Electric Metro rail or shared carpool network',
    impactReduction: '75% reduction in personal PM2.5 inhalation & 3.2 kg CO2e saved daily',
    description:
      'Public rail travel removes you from street-level tailpipe exhaust while significantly curbs per-capita urban congestion emissions.',
    category: 'Clean Mobility',
  },
  {
    currentPractice: 'Open wood or biomass space heating for winter warmth',
    alternative: '5-star energy efficient ceramic / infrared space heater',
    impactReduction: '98% indoor particulate reduction & zero toxic carbon monoxide',
    description:
      'Biomass burning is the single largest contributor to toxic localized winter smog; electric heating keeps living spaces safe and smoke-free.',
    category: 'Home Heating',
  },
  {
    currentPractice: 'Open window natural morning cooling',
    alternative: 'Scheduled nighttime HEPA recirculation with air dampers',
    impactReduction: '85% indoor PM2.5 drop during hazardous inversion episodes',
    description:
      'Prevents heavy ground-level particulate clouds from entering living spaces while preserving fresh, conditioned indoor air.',
    category: 'Indoor Climate',
  },
  {
    currentPractice: 'Open agricultural stubble or garden leaf burning',
    alternative: 'Microbial bio-decomposer spraying and mulching',
    impactReduction: '100% elimination of localized smoke plumes and black carbon',
    description:
      'Turning organic waste into nutrient-rich compost eliminates toxic smoke while enriching local soil organic matter.',
    category: 'Waste Management',
  },
  {
    currentPractice: 'Solo gasoline delivery errands',
    alternative: 'Consolidated weekly deliveries via EV logistics',
    impactReduction: '60% weekly transport footprint reduction',
    description:
      'Grouping household errands into bundled deliveries prevents redundant short-trip cold-engine tailpipe pollution.',
    category: 'Household Logistics',
  },
];
