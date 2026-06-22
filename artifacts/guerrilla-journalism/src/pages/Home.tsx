import React from "react";
import { motion } from "framer-motion";

function NavBar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-accent bg-background/90 backdrop-blur">
      <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4">
          <span className="text-xl font-bold tracking-wider uppercase text-foreground">
            GUERRILLA JOURNALISM
          </span>
          <span className="text-sm text-muted-foreground italic">
            An Omniversal Media Investigation
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm font-mono tracking-tight">
          {["Hero", "Case", "Investigation", "Timeline", "Actors", "Documents"].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="hover:text-accent transition-colors uppercase"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-8 pl-6 border-l-4 border-accent text-2xl italic font-serif py-2 text-foreground/90">
      {children}
    </blockquote>
  );
}

function DocExcerpt({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-8 p-6 bg-card border border-border border-l-4 border-l-accent/50 font-mono text-sm leading-relaxed whitespace-pre-wrap">
      {children}
    </div>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="min-h-[80vh] flex flex-col justify-center py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-widest bg-accent text-accent-foreground rounded-full">
          INVESTIGATION
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
          The Court That Wouldn't Stop
        </h1>
        <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8 max-w-4xl leading-snug">
          How Texas Family Courts Became a Weapon Against a Domestic Violence Survivor
        </h2>
        <div className="font-mono text-sm tracking-tight text-muted-foreground mb-8">
          LLANO COUNTY / BEXAR COUNTY, TEXAS — June 2026
        </div>
        <p className="text-lg md:text-xl leading-relaxed max-w-3xl mb-8">
          A Texas mother and managing conservator has petitioned the Texas Supreme Court for a writ of mandamus after a series of proceedings she alleges were conducted without legal authority resulted in a default judgment stripping her of custody rights — all while an active protective order from a second county remained in force and a criminal investigation was opened by the Llano County Sheriff's Office.
        </p>
        
        <hr className="border-accent w-24 mb-8" />
        
        <div className="flex flex-col gap-2 font-mono text-sm text-foreground/80 mb-12">
          <div>TXSC No. 26-0591 — <span className="text-accent font-bold">PENDING</span></div>
          <div>LCSO Case No. 26-13117 — <span className="text-accent font-bold">OPEN INVESTIGATION</span></div>
        </div>

        <PullQuote>
          "The verbal rulings made that day have no legal force under Texas law."
        </PullQuote>
      </motion.div>
    </section>
  );
}

function CaseGlance() {
  const cards = [
    "TXSC Case No. 26-0591 — In re Jaimee Michelle Womack (PENDING)",
    "Bexar County Cause No. 2023EM503094 — 37th District Court (SAPCR)",
    "Llano County Cause No. 26-150-DCFAM-23683 — Protective Order (Appealed)",
    "Llano County Cause No. 26-150-DCFAM-23569 — Adoption/TPR Proceeding",
    "Fourth Court of Appeals No. 04-26-00374-CV — Mandamus, accepted May 8, 2026",
    "Third Court of Appeals (Austin) — Protective Order Appeal",
    "SCJC Complaint Nos. 26-1051 and 26-1052 — Filed against two judicial officers",
    "State Bar Grievance No. 202604026 — Filed against withdrawing counsel",
  ];

  return (
    <section id="case" className="py-20 border-t border-border">
      <h3 className="text-accent font-mono text-sm font-bold tracking-widest uppercase mb-12">
        THE CASE AT A GLANCE
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card p-6 border-l-2 border-accent font-mono text-sm"
          >
            {card}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Investigation() {
  return (
    <section id="investigation" className="py-20 border-t border-border max-w-4xl">
      <h3 className="text-accent font-mono text-sm font-bold tracking-widest uppercase mb-12">
        THE INVESTIGATION
      </h3>

      <div className="space-y-16">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h4 className="text-3xl font-bold mb-6">A. The Transfer That Never Happened</h4>
          <p className="text-lg leading-relaxed mb-6">
            Texas Family Code §§ 155.201(a) and (a-1) require mandatory transfer of a child custody case when the child has resided in a new county for six months or more, or when an adoption proceeding is filed in that county. Court filings allege the child at the center of this case has resided in Llano County, Texas since approximately March 2024 — yet the Bexar County 37th District Court continued to conduct proceedings on the merits, purportedly without legal authority to do so. On March 13, 2026, an adoption proceeding was filed in Llano County (Cause No. 26-150-DCFAM-23569), which court filings contend triggered a second, independent divestiture ground under §155.201(a-1) that cannot be waived or objected to by the originating court. The Texas Supreme Court has held that a court has no discretion to delay a mandatory transfer once the statutory predicate is met. See Proffer v. Yates, 734 S.W.2d 671 (Tex. 1987).
          </p>
          <PullQuote>
            "A court has no discretion to delay a mandatory transfer once the statutory predicate is met. — Proffer v. Yates, 734 S.W.2d 671"
          </PullQuote>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h4 className="text-3xl font-bold mb-6">B. Judges Without Authority</h4>
          <p className="text-lg leading-relaxed mb-6">
            According to court filings in TXSC No. 26-0591, Cause No. 2023EM503094 has never had a formally assigned district judge. At least six different judicial officers have been identified in the proceeding's record. On May 6, 2026, a visiting judge — The Honorable Lawrence E. Noll — presided over a trial-on-the-merits setting without a written assignment order, as required by Texas Government Code § 74.056. The only documentation of that proceeding is a handwritten half-sheet docket notation. No court reporter was present. No formal written order was entered. The verbal rulings made that day have no legal force under Texas law.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            On June 10, 2026, a judge's note bearing initials identified as a judicial officer of the 224th District Court — a court in which this case does not appear on the formal docket — purported to reset the matter to June 17, 2026. The 224th District Court is a civil court; Cause No. 2023EM503094 is pending in the 37th District Court. SCJC Complaints Nos. 26-1051 and 26-1052 have been filed against two of the judicial officers involved.
          </p>
          <DocExcerpt>
            DOCUMENTATION OF PROCEEDING (May 6, 2026):{"\n"}
            Handwritten half-sheet docket notation.{"\n"}
            No court reporter present.{"\n"}
            No formal written order entered.{"\n"}
            Verbal rulings — no legal force under Texas law.
          </DocExcerpt>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h4 className="text-3xl font-bold mb-6">C. The Agreement Nobody Signed For</h4>
          <p className="text-lg leading-relaxed mb-6">
            On October 31, 2025, a document styled as a Rule 11 Agreement was executed. Texas Rule of Civil Procedure 11 requires such agreements to be signed by the parties or their attorneys, with client authorization, and filed with the case papers. According to court filings, the Relator — the child's managing conservator — received no service of this agreement, was not informed of its existence, and did not authorize her then-counsel to execute it. Also signing the agreement was the court-appointed amicus attorney, Jennifer Warren Locke of Locke Law Group PLLC. Texas Family Code § 107.0265 (effective September 1, 2025) defines the role and authority of amicus attorneys in child custody proceedings. That statute does not authorize an amicus attorney to execute binding agreements on behalf of parties. Relator contends the agreement is legally void and unenforceable. Her former counsel, Molly Susan Yingling of Wheeler Law PLLC, is the subject of State Bar Grievance No. 202604026 in connection with these events.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h4 className="text-3xl font-bold mb-6">D. The Welfare Check and the Caller</h4>
          <p className="text-lg leading-relaxed mb-6">
            On June 16, 2026 — two days before a scheduled final protective order hearing in Llano County — deputies of the Llano County Sheriff's Office conducted a welfare check at the household protected under an active Temporary Ex Parte Protective Order issued June 11, 2026. The TEPPO, signed by the Honorable J. Allan Garrett of the 33rd District Court, expressly prohibited the respondent from approaching within 200 yards of the protected address or engaging in surveillance through any agent or third party. The official Llano County Sheriff's Office Computer-Aided Dispatch record (Call No. 26-12995) identifies the caller as "JENNIFER LACKE" — a phonetic rendering of Jennifer Warren Locke, the court-appointed amicus attorney. The dispatcher's notation reads: "LAWER REPRESENTING THE CHILD 4YOF."
          </p>
          <p className="text-lg leading-relaxed mb-6">
            At the June 18, 2026 final protective order hearing, the opposing party confirmed in open court that Jennifer Locke had placed the call. Body-worn camera footage from the responding deputies shows them finding and reading the active protective order posted on the door of the protected residence and noting that it remained in force. The Llano County Sheriff's Office opened a formal investigation, LCSO Case No. 26-13117, on June 18, 2026.
          </p>
          <div className="my-8 p-6 bg-card border border-border border-l-4 border-l-accent font-mono text-sm leading-relaxed whitespace-pre-wrap">
            LCSO CAD RECORD — Call No. 26-12995{"\n"}
            Caller identified: JENNIFER LACKE{"\n"}
            Dispatcher notation: LAWER REPRESENTING THE CHILD 4YOF{"\n"}
            Date: June 16, 2026{"\n"}
            Status: LCSO Case No. 26-13117 — INVESTIGATION OPENED June 18, 2026
          </div>
          <PullQuote>
            "LAWER REPRESENTING THE CHILD 4YOF — LCSO CAD Record No. 26-12995"
          </PullQuote>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h4 className="text-3xl font-bold mb-6 flex items-center gap-4 flex-wrap">
            E. The Default That Shouldn't Exist
            <span className="inline-block px-2 py-1 text-xs font-mono font-bold uppercase tracking-widest bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 rounded-full">
              DEVELOPING
            </span>
          </h4>
          <p className="text-lg leading-relaxed mb-6">
            On June 17, 2026 — after amicus attorney Locke disclosed to the Bexar County court that a protective order from a coordinate court was pending — the 37th District Court of Bexar County entered a default judgment awarding the opposing party exclusive conservatorship rights and reducing the Relator to supervised visitation. Court filings characterize this judgment as void on multiple independent grounds: (1) the court had been divested of authority to proceed on the merits under Texas Family Code §§ 155.201(a) and (a-1); (2) the proceeding was noticed through an unauthorized setting originating from an unsigned filing by counsel who had been ordered withdrawn from the case; (3) the default was entered the day before a Llano County criminal investigation opened into the same parties; and (4) the entry of the default while a coordinate court's active protective order was disclosed to the court represents a direct conflict between two courts of competent jurisdiction. The Texas Supreme Court in TXSC No. 26-0591 has not yet ruled on the pending emergency motion for temporary relief.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h4 className="text-3xl font-bold mb-6">F. The Pattern</h4>
          <p className="text-lg leading-relaxed mb-6">
            Court filings document a pattern of conduct across multiple proceedings: A covert AirTag tracking device was placed in the child's toy on July 31, 2023, during a period when the child's managing conservator was seeking safety. A judicial nondisclosure order under Texas Family Code § 105.006(c) — entered because of a documented history of family violence — prohibited the opposing party from knowing the household's location. Court filings allege this protection was systematically circumvented through: the AirTag, the deployment of a private investigator (admitted on the record at the May 6, 2026 hearing), and at least three documented welfare checks directed at the protected household — two of which were admitted in the opposing party's own court filings and police reports. The June 16, 2026 welfare check, occurring under an active TEPPO, is alleged to represent coordinated circumvention of that nondisclosure protection through the participation of a court-appointed officer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Timeline() {
  const events = [
    { date: "July 31, 2023", color: "bg-red-500", title: "AirTag Placed in Child's Toy", desc: "Covert tracking device placed during period managing conservator was seeking safety; active nondisclosure order was in effect." },
    { date: "October 31, 2025", color: "bg-red-500", title: "Unauthorized Rule 11 Agreement Executed", desc: "Agreement signed without client knowledge or authorization; amicus attorney also signed, exceeding statutory authority." },
    { date: "March 13, 2026", color: "bg-green-500", title: "Adoption Proceeding Filed, Llano County", desc: "Cause No. 26-150-DCFAM-23569 filed; triggers mandatory transfer under Tex. Fam. Code § 155.201(a-1)." },
    { date: "May 6, 2026", color: "bg-red-500", title: "Unauthorized Trial Setting", desc: "Visiting Judge Noll presides without written assignment; no court reporter; no written order; verbal rulings unenforceable." },
    { date: "May 8, 2026", color: "bg-blue-500", title: "Fourth Court Accepts Mandamus", desc: "Fourth Court of Appeals accepts No. 04-26-00374-CV." },
    { date: "June 11, 2026", color: "bg-green-500", title: "TEPPO Issued, Llano County", desc: "Honorable J. Allan Garrett issues Temporary Ex Parte Protective Order; 200-yard exclusion zone." },
    { date: "June 16, 2026", color: "bg-red-500", title: "Welfare Check Under Active TEPPO", desc: "LCSO deputies respond to call; CAD record identifies caller as \"JENNIFER LACKE.\" Protective order found posted at door." },
    { date: "June 17, 2026", color: "bg-red-500", title: "Default Judgment Entered", desc: "37th District Court enters default awarding opposing party exclusive conservatorship — one day before criminal investigation opens." },
    { date: "June 18, 2026", color: "bg-green-500", title: "LCSO Investigation Opened", desc: "LCSO Case No. 26-13117 opened. At protective order hearing, opposing party confirms amicus attorney placed the June 16 call. Final protective order denied (appealed to Third Court of Appeals, Austin)." },
    { date: "June 18, 2026", color: "bg-blue-500", title: "TXSC No. 26-0591", desc: "Emergency motion for temporary relief pending before the Texas Supreme Court." }
  ];

  return (
    <section id="timeline" className="py-20 border-t border-border">
      <h3 className="text-accent font-mono text-sm font-bold tracking-widest uppercase mb-12">
        TIMELINE OF KEY EVENTS
      </h3>
      <div className="relative border-l border-accent/30 ml-4 md:ml-0 md:pl-8 space-y-8">
        {events.map((evt, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-6 md:pl-0"
          >
            <div className={`absolute -left-[30px] md:-left-[38px] top-1 w-3 h-3 rounded-full ${evt.color} shadow-[0_0_10px_rgba(255,255,255,0.2)] hover:scale-150 transition-transform cursor-pointer`} />
            <div className="font-mono text-sm text-muted-foreground mb-1">{evt.date}</div>
            <div className="font-bold text-lg mb-2">{evt.title}</div>
            <p className="text-foreground/80 leading-relaxed">{evt.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Actors() {
  const actors = [
    { name: "Jaimee Michelle Womack", role: "Relator / Managing Conservator, pro se", desc: "Petitioner in TXSC No. 26-0591" },
    { name: "Ethan Ross Womack", role: "Independent Appellant / Supplemental Filer", desc: "Filed independent protective order appeal; supplemental filer at TXSC" },
    { name: "Justin Heath Walton", role: "Opposing Party / Real Party in Interest", desc: "" },
    { name: "Jennifer Warren Locke (Locke Law Group PLLC)", role: "Court-Appointed Amicus Attorney", desc: "Identified as caller in LCSO CAD No. 26-12995; subject of LCSO Case No. 26-13117" },
    { name: "Molly Susan Yingling (Wheeler Law PLLC)", role: "Former Counsel (Relator)", desc: "Subject of State Bar Grievance No. 202604026" },
    { name: "Judge Angelica I. Jimenez", role: "37th District Court, Bexar County", desc: "Presiding judge of underlying SAPCR" },
    { name: "Judge Nicole Garza", role: "Presiding Civil District Judge, Bexar County", desc: "Subject of SCJC Complaint 26-1051" },
    { name: "Visiting Judge Lawrence E. Noll", role: "Visiting Judge", desc: "Presided May 6, 2026 without written assignment order — Subject of SCJC Complaint 26-1052" },
    { name: "Judge J. Allan Garrett", role: "33rd District Court, Llano County", desc: "Issued TEPPO June 11, 2026; denied final protective order June 18, 2026 (order appealed)" }
  ];

  return (
    <section id="actors" className="py-20 border-t border-border">
      <h3 className="text-accent font-mono text-sm font-bold tracking-widest uppercase mb-12">
        KEY ACTORS
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {actors.map((actor, i) => (
          <div key={i} className="bg-card p-6 border border-border flex flex-col gap-2">
            <div className="font-bold text-lg">{actor.name}</div>
            <div className="italic text-muted-foreground text-sm">{actor.role}</div>
            {actor.desc && <div className="text-sm mt-2 font-mono text-foreground/70">{actor.desc}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Documents() {
  const docs = [
    "TXSC Petition No. 26-0591 — In re Jaimee Michelle Womack — Texas Supreme Court, Mandamus Petition (PENDING)",
    "Fourth Court of Appeals No. 04-26-00374-CV — Mandamus Accepted May 8, 2026",
    "Llano County Cause No. 26-150-DCFAM-23683 — Temporary Ex Parte Protective Order (TEPPO), issued June 11, 2026",
    "LCSO CAD Call Sheet No. 26-12995 — Computer-Aided Dispatch Record, June 16, 2026; Caller: JENNIFER LACKE",
    "Rule 11 Agreement — October 31, 2025 — Bexar County Cause No. 2023EM503094",
    "SCJC Complaint No. 26-1051 — Filed against Judge Nicole Garza, Presiding Civil District Judge, Bexar County",
    "SCJC Complaint No. 26-1052 — Filed against Visiting Judge Lawrence E. Noll",
    "State Bar Grievance No. 202604026 — Filed against Molly Susan Yingling, Wheeler Law PLLC"
  ];

  return (
    <section id="documents" className="py-20 border-t border-border">
      <h3 className="text-accent font-mono text-sm font-bold tracking-widest uppercase mb-8">
        DOCUMENTS OF RECORD
      </h3>
      <p className="text-lg leading-relaxed mb-8 max-w-4xl">
        This report is based on court filings, official government records, and documented evidence. The following primary source documents are referenced in this investigation.
      </p>
      <div className="grid grid-cols-1 gap-4">
        {docs.map((doc, i) => (
          <div key={i} className="bg-card p-4 border-l-2 border-accent font-mono text-sm">
            {doc}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-accent mt-20 py-12 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-3xl">
          This report is based on court filings, official government records, and documented evidence. All allegations contained herein are drawn from sworn court documents and official government records. This publication is a journalistic account of matters of public record.
        </p>
        <div className="flex flex-col md:flex-row justify-between gap-4 border-t border-border pt-8 text-sm">
          <div className="text-muted-foreground font-mono">
            © 2026 Omniversal Media LLC | GuerrillaJournalism.com | legal@omniversalmedia.llc
          </div>
          <div className="flex gap-4 text-muted-foreground font-mono">
            <span>guerrillajournalism.com</span>
            <span>omniversalmedia.press</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      <NavBar />
      <main className="container mx-auto px-4 md:px-8 max-w-5xl">
        <HeroSection />
        <CaseGlance />
        <Investigation />
        <Timeline />
        <Actors />
        <Documents />
      </main>
      <Footer />
    </div>
  );
}
