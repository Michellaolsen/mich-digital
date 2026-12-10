# Sikkerhedsgennemgang af MICH Digital

## Kort status
Det hurtige tjek fandt ingen alvorlige huller:
- Beskeder fra kontaktformularen kan kun sendes ind. Ingen udefra kan læse dem – kun du, via backend.
- Formularen har grænser for, hvor lange teksterne må være.
- Ingen af de programdele, siden bruger, har kendte sikkerhedsfejl.
- Siden har intet login, ingen betaling og ingen hemmelige nøgler i koden.

En dybere gennemgang kører lige nu (5–15 min). Planen opdateres, hvis den finder noget.

## Forslag til forbedringer
1. **Beskyt formularen mod spam-robotter.** I dag kan en robot sende tusindvis af falske beskeder. Jeg tilføjer et usynligt "fældefelt", som kun robotter udfylder – de beskeder bliver smidt væk. Ingen ekstra besvær for rigtige besøgende.
2. **Tjek beskederne på serveren i stedet for kun i browseren.** Så kan ingen snyde forbi tjekket ved at sende direkte. Ugyldige e-mailadresser afvises.
3. **Bedre "visitkort" i Google og ved deling.** Fjern "Lovable" som forfatter og Twitter-konto i sidens skjulte oplysninger, så de ikke kan misbruges til at efterligne dig.
4. **Privatlivstekst.** Formularen gemmer navn og e-mail. Efter GDPR bør der stå en kort tekst om, hvad oplysningerne bruges til, og hvor længe de gemmes.
5. **Slet gamle henvendelser automatisk** (fx efter 12 måneder), så du ikke opbevarer persondata længere end nødvendigt.

## Teknisk
- Honeypot-felt + server function (createServerFn) med zod-validering, insert via server; anon INSERT-policy fjernes bagefter.
- Opdater meta i __root.tsx (author, twitter:site).
- Privatlivsnote under formularen.
- Valgfrit: planlagt sletning af contact_requests ældre end 12 mdr.
