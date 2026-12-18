// The one place for emission factors, their source and their year.
// Every label, calculation, source line and CSV value on the page reads from here.
// To move to a new year's factors, change this file only.
window.EMISSION_FACTORS = {
  source: "UK Government GHG Conversion Factors for Company Reporting",
  year: 2026,
  note:
    "Car factors are per vehicle km and assume you travel alone. " +
    "Flight factors include radiative forcing.",
  // Flights (flight: true) show what the same trip would emit with this mode.
  comparisonModeId: "train",
  comparisonNote:
    "The train comparison uses the same distance as the flight, so it is an estimate.",
  modes: [
    {
      id: "car-petrol",
      label: "Car, petrol (average car)",
      factor: 0.16152,
      unit: "per vehicle km",
    },
    {
      id: "car-electric",
      label: "Car, electric (average battery electric car)",
      factor: 0.02686,
      unit: "per vehicle km",
    },
    {
      id: "train",
      label: "Train (national rail)",
      factor: 0.03092,
      unit: "per passenger km",
    },
    {
      id: "train-international",
      label: "Train (international rail)",
      factor: 0.01135,
      unit: "per passenger km",
    },
    {
      id: "flight-domestic",
      label: "Domestic flight (average passenger, with radiative forcing)",
      factor: 0.22928,
      unit: "per passenger km",
      flight: true,
    },
    {
      id: "flight-short-haul",
      label: "Short-haul flight (average passenger, with radiative forcing)",
      factor: 0.12786,
      unit: "per passenger km",
      flight: true,
    },
  ],
};
