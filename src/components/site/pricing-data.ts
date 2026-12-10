export const websitePlans = [
  { name: "Onepager", pages: "Én samlet side", priceDkk: 3, lead: "Et enkelt digitalt visitkort til din virksomhed.", hi: false },
  { name: "5–10 undersider", pages: "Plads til mere indhold", priceDkk: 11, lead: "Til virksomheden med flere ydelser og mere at fortælle.", hi: true },
  { name: "Mere end 10 undersider", pages: "En større hjemmeside", priceDkk: 16, lead: "Til virksomheden med et større indholdsunivers.", hi: false },
];

export const pricingTerms = {
  personalServiceIncluded: false,
  separatelyPaidServices: ["Professionelle launchvideoer", "Dronevideoer", "Brugertest", "Professionelle billeder direkte fra butikken", "Løbende vedligeholdelse", "Kundebesøg", "Indsigt i dit kundesegment", "Tracking af hjemmesiden"],
};

export const serviceAddons = [
  { id: "launch", name: "Professionelle launchvideoer", priceDkk: 3500, monthly: false, scope: "En kort video med optagelse og redigering." },
  { id: "drone", name: "Dronevideoer", priceDkk: 2500, monthly: false, scope: "En kort redigeret video, hvor flyvning er tilladt." },
  { id: "testing", name: "Brugertest", priceDkk: 4500, monthly: false, scope: "Tre tests og anbefalinger. Deltagerbetaling aftales særskilt." },
  { id: "photos", name: "Professionelle billeder direkte fra butikken", priceDkk: 2000, monthly: false, scope: "En times fotografering og 10 redigerede billeder." },
  { id: "maintenance", name: "Løbende vedligeholdelse", priceDkk: 500, monthly: true, scope: "Op til en times mindre ændringer pr. måned." },
  { id: "visit", name: "Kundebesøg", priceDkk: 750, monthly: false, scope: "Et besøg på en time nær Solrød." },
];