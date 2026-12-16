# Intent: Business travel CO2 calculator

**Author:** Zyad Hatquai
**Date:** 16 December 2026
**Status:** draft
**This is:** a new tool

## In my words

I want to build a small tool: a business travel CO2 calculator, just for me, on one page.
I add a trip: date, from, to, mode (car petrol, car electric, train, domestic flight, short-haul flight) and distance in km.
It shows the kg CO2e of each trip and the total of all trips on the page. Nothing is saved and nobody logs in.
Factors (UK government GHG conversion factors 2026):
- car, petrol (average car): 0.16152 kg CO2e per km
- car, electric (average battery electric car): 0.02686 kg CO2e per km
- train (national rail): 0.03092 kg CO2e per passenger km
- domestic flight (average passenger, with radiative forcing): 0.22928 kg CO2e per passenger km
- short-haul flight (average passenger, with radiative forcing): 0.12786 kg CO2e per passenger km
The factors live in one place, and the page names the source and year.
I want it live on Netlify today.
