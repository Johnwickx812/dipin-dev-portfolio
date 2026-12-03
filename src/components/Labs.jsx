import SectionHeading from './SectionHeading';
import { labs } from '../data/site';

const Labs = () => {
  return (
    <section
      id="labs"
      className="py-24 md:py-28 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          number="05"
          title="Cloud, Linux & Networking Labs"
          kicker="Practice & Ongoing Learning"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Practical lab tracks covering Linux, AWS fundamentals, networking, application
          debugging, and Windows support basics. Labeled transparently as practice or
          project-applied learning.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {labs.map((lab) => (
          <article
            key={lab.title}
            className="min-w-0 border border-chalk/10 bg-stadium-charcoal p-5 md:p-6 rounded-sm flex flex-col justify-between gap-4 hover:border-floodlight/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] text-floodlight uppercase tracking-wider bg-floodlight/10 border border-floodlight/30 px-2 py-0.5 rounded-sm">
                  {lab.number}
                </span>
                <span className="font-mono text-[10px] text-tactical-amber uppercase tracking-wider border border-tactical-amber/30 bg-tactical-amber/10 px-2 py-0.5 rounded-sm">
                  {lab.status}
                </span>
              </div>

              <h3 className="text-chalk font-semibold text-lg mb-3">{lab.title}</h3>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {lab.topics.map((topic) => (
                  <span
                    key={topic}
                    className="font-mono text-[11px] text-chalk/85 bg-pitch-void border border-chalk/12 px-2 py-0.5 rounded-sm"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-muted-chalk text-xs leading-relaxed border-t border-chalk/10 pt-3">
              {lab.note}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Labs;
