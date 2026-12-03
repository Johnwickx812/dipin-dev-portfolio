import SectionHeading from './SectionHeading';
import { targetRoles } from '../data/site';

const CareerProfile = () => {
  return (
    <section
      id="career-profile"
      className="py-24 md:py-28 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          number="09"
          title="Career Profile"
          kicker="Target Entry-Level Roles"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Entry-level opportunities I am actively targeting based on my BCA degree,
          full-stack internship, freelance application troubleshooting, and ongoing Cloud,
          Linux, and Networking practice.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {targetRoles.map((role, idx) => (
          <article
            key={role.title}
            className="min-w-0 border border-chalk/12 bg-stadium-charcoal p-6 rounded-sm hover:border-floodlight/40 transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-floodlight bg-floodlight/10 border border-floodlight/30 px-2.5 py-0.5 rounded-sm">
                  TARGET ROLE 0{idx + 1}
                </span>
              </div>
              <h3 className="font-display font-bold uppercase text-2xl text-chalk mb-2">
                {role.title}
              </h3>
              <p className="text-sm text-muted-chalk leading-relaxed">{role.focus}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CareerProfile;
