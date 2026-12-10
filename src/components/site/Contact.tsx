import { ContactRays } from "./ContactRays";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { motion } from "motion/react";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(1, "Skriv venligst dit navn").max(100),
  company: z.string().trim().max(150),
  email: z.string().trim().email("Tjek lige din e-mail").max(255),
  dream: z.string().trim().min(1, "Fortæl mig lidt om din idé").max(2000),
  budget: z.string().trim().max(100),
});
type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const keys = ["name", "company", "email", "dream", "budget"] as const;

const field = "w-full rounded-2xl border-2 border-input bg-card px-4 py-3 text-foreground outline-hidden transition-colors focus:border-primary";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(keys.map((k) => { const v = fd.get(k); return [k, typeof v === "string" ? v : ""]; })));
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        const k = keys.find((x) => x === key);
        if (k) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const d = parsed.data;
    const { error } = await supabase.from("contact_requests").insert({ name: d.name, email: d.email, dream: d.dream, company: d.company || null, budget: d.budget || null });
    setStatus(error ? "error" : "sent");
  }

  return (
    <section id="kontakt" className="px-4 py-24">
      <div className="relative isolate mx-auto grid max-w-6xl gap-12 overflow-hidden rounded-[2.5rem] bg-ink p-8 text-ink-foreground sm:p-12 lg:grid-cols-2">
        <ContactRays />
        <Reveal className="relative">
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">Har du en idé? <span className="text-gradient">Lad os gøre den digital.</span> ✨</h2>
          <div className="mt-6 space-y-4 text-lg opacity-80">
            <p>Du behøver ikke have styr på alt det tekniske.</p>
            <p>Du skal bare fortælle mig lidt om din virksomhed, og hvad du drømmer om. Så finder vi sammen ud af, hvordan vi skaber en hjemmeside, der passer til dig og dit budget.</p>
          </div>
          <p className="mt-10 font-hand text-3xl text-secondary">Jeg glæder mig til at høre fra dig ♥</p>
        </Reveal>
        <div className="relative rounded-[2rem] bg-background p-6 text-foreground sm:p-8">
          {status === "sent" ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-12 text-center" role="status">
              <p className="text-6xl">🚀</p>
              <h3 className="mt-4 text-3xl font-extrabold">Din idé er landet!</h3>
              <p className="mt-2 text-muted-foreground">Tak fordi du skrev. Jeg vender tilbage til dig hurtigst muligt.</p>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              {([["name", "Navn", "text", true], ["company", "Virksomhed", "text", false], ["email", "E-mail", "email", true]] as const).map(([n, l, t, req]) => (
                <div key={n}>
                  <label htmlFor={n} className="mb-1 block text-sm font-semibold">{l}{req ? " *" : ""}</label>
                  <input id={n} name={n} type={t} autoComplete={n === "company" ? "organization" : n} aria-invalid={!!errors[n]} aria-describedby={errors[n] ? `${n}-err` : undefined} className={field} />
                  {errors[n] && <p id={`${n}-err`} className="mt-1 text-sm text-destructive">{errors[n]}</p>}
                </div>
              ))}
              <div>
                <label htmlFor="dream" className="mb-1 block text-sm font-semibold">Hvad drømmer du om? *</label>
                <textarea id="dream" name="dream" rows={4} aria-invalid={!!errors.dream} aria-describedby={errors.dream ? "dream-err" : undefined} className={field} />
                {errors.dream && <p id="dream-err" className="mt-1 text-sm text-destructive">{errors.dream}</p>}
              </div>
              <div>
                <label htmlFor="budget" className="mb-1 block text-sm font-semibold">Eventuelt budget</label>
                <input id="budget" name="budget" type="text" placeholder="Fx 'ved ikke endnu'" className={field} />
              </div>
              {status === "error" && <p className="text-sm text-destructive" role="alert">Ups, beskeden blev ikke sendt. Prøv igen om lidt.</p>}
              <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                {status === "sending" ? "Sender..." : "Send min idé afsted 🚀"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
