import { useState } from 'react';
import { FaCopy, FaCheck } from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import { guides } from '../data/site';

const KnowledgeBase = () => {
  const [copiedCmd, setCopiedCmd] = useState(null);

  const handleCopy = (command, title) => {
    navigator.clipboard.writeText(command);
    setCopiedCmd(title);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section
      id="docs"
      className="py-24 md:py-28 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          number="06"
          title="Technical Knowledge Base & Troubleshooting Runbooks"
          kicker="Command Reference & Diagnostic Checklists"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Practical troubleshooting runbooks and diagnostic command references across Linux,
          DNS, AWS EC2, networking, REST APIs, PostgreSQL, and Windows.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {guides.map((guide, index) => (
          <article
            key={guide.title}
            className="min-w-0 border border-chalk/10 bg-stadium-charcoal p-5 md:p-6 rounded-sm flex flex-col justify-between gap-4 hover:border-floodlight/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-floodlight uppercase tracking-wider bg-floodlight/10 border border-floodlight/30 px-2 py-0.5 rounded-sm">
                  RUNBOOK 0{index + 1}
                </span>
                <span className="font-mono text-[10px] text-muted-chalk uppercase">
                  {guide.category}
                </span>
              </div>
              <h3 className="text-chalk font-semibold text-lg mb-2">{guide.title}</h3>
              <p className="text-muted-chalk text-sm leading-relaxed mb-4">{guide.outline}</p>
            </div>

            {guide.command && (
              <div className="bg-pitch-void p-3 rounded-sm border border-chalk/12 font-mono text-xs flex items-center justify-between gap-2 overflow-x-auto">
                <span className="text-floodlight/95 truncate">$ {guide.command}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(guide.command, guide.title)}
                  className="text-muted-chalk hover:text-floodlight transition-colors shrink-0 p-1"
                  title="Copy command"
                  aria-label={`Copy command for ${guide.title}`}
                >
                  {copiedCmd === guide.title ? (
                    <FaCheck className="text-turf-emerald w-3.5 h-3.5" />
                  ) : (
                    <FaCopy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default KnowledgeBase;
