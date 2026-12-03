import { useState } from 'react';
import SectionHeading from './SectionHeading';
import EvidenceSlot from './EvidenceSlot';
import { caseSteps, cases } from '../data/site';

const CaseStudies = () => {
  const [openId, setOpenId] = useState(cases[0].title);

  return (
    <section
      id="cases"
      className="py-24 md:py-28 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          number="04"
          title="Technical Troubleshooting & Investigation"
          kicker="Practical Troubleshooting Exercises"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Learning and practice scenarios following Problem → Verification. These are
          practical troubleshooting exercises, not claimed production incidents.
        </p>
      </div>

      <div className="space-y-3.5">
        {cases.map((item) => {
          const open = openId === item.title;
          return (
            <article
              key={item.title}
              className={`min-w-0 border rounded-sm transition-colors overflow-hidden ${
                open
                  ? 'border-floodlight/50 bg-stadium-charcoal'
                  : 'border-chalk/10 bg-tunnel-card/70 hover:border-chalk/30'
              }`}
            >
              <button
                type="button"
                className="w-full text-left p-5 md:p-6 flex flex-wrap items-center justify-between gap-4 group"
                onClick={() => setOpenId(open ? null : item.title)}
                aria-expanded={open}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-sm font-mono text-xs transition-colors ${
                      open
                        ? 'bg-floodlight text-pitch-void font-bold'
                        : 'bg-pitch-void text-floodlight border border-floodlight/30'
                    }`}
                  >
                    {open ? '▼' : '▶'}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-floodlight">{item.number}</span>
                      <h3 className="text-chalk font-semibold text-lg group-hover:text-floodlight transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-muted-chalk text-sm mt-0.5">{item.summary}</p>
                  </div>
                </div>

                <span className="font-mono text-[11px] text-tactical-amber bg-tactical-amber/10 border border-tactical-amber/30 px-2.5 py-1 rounded-sm uppercase tracking-wider font-semibold">
                  {item.tag}
                </span>
              </button>

              {open && (
                <div className="border-t border-chalk/10 bg-pitch-void/50">
                  <div className="p-5 border-b border-chalk/10 bg-pitch-void/70">
                    <p className="font-mono text-[11px] text-muted-chalk uppercase tracking-wider mb-2.5">
                      Structured Technical Investigation Flow
                    </p>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                      {caseSteps.map((step, idx) => (
                        <span
                          key={step}
                          className="bg-stadium-charcoal border border-chalk/12 text-chalk px-2.5 py-1 rounded-sm flex items-center gap-1.5"
                        >
                          <span className="text-floodlight font-bold">{idx + 1}.</span>
                          <span>{step}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <ol className="divide-y divide-chalk/10">
                    {caseSteps.map((step, idx) => (
                      <li
                        key={step}
                        className="p-5 grid md:grid-cols-5 gap-3 hover:bg-tunnel-card/40 transition-colors"
                      >
                        <div className="md:col-span-1 flex items-start gap-2">
                          <span className="font-mono text-xs font-bold text-floodlight bg-floodlight/10 px-1.5 py-0.5 rounded-sm border border-floodlight/25">
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-xs font-semibold text-chalk uppercase tracking-wider mt-0.5">
                            {step}
                          </span>
                        </div>
                        <p className="text-muted-chalk text-sm md:col-span-4 leading-relaxed">
                          {item.detail[step]}
                        </p>
                      </li>
                    ))}
                    <li className="p-5">
                      <EvidenceSlot
                        label={`Practice lab log placeholder for ${item.title} — add terminal output or packet notes when documented.`}
                      />
                    </li>
                  </ol>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default CaseStudies;
