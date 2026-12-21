import React from 'react';
import { Briefcase, ExternalLink, GraduationCap, MapPin, Users } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/experience';
import { TimelineItem } from '../types/portfolio';

const ExperienceCard: React.FC<{ item: TimelineItem }> = ({ item }) => (
  <article className="relative pl-6 border-l border-border-glass pb-6 last:pb-0">
    <span
      className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary-container"
      aria-hidden="true"
    />
    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
      <span className="text-xs font-medium text-primary-container">{item.badge}</span>
      <span className="text-xs font-mono text-text-muted">{item.period}</span>
    </div>
    <h4 className="font-display text-base sm:text-lg font-semibold text-text-primary">
      {item.roleOrDegree}
    </h4>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted mt-0.5">
      <span className="font-medium text-text-primary">{item.organization}</span>
      <span className="inline-flex items-center gap-1">
        <MapPin className="w-3 h-3 shrink-0" />
        {item.location}
      </span>
    </div>
    <p className="text-sm text-text-muted mt-2 leading-relaxed">{item.summary}</p>
    <ul className="list-disc list-inside text-xs text-text-muted mt-2.5 space-y-1">
      {item.highlights.map((h) => (
        <li key={h}>{h}</li>
      ))}
    </ul>
    {item.link && (
      <a
        href={item.link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-container hover:underline mt-3"
      >
        <span>{item.link.label}</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    )}
  </article>
);

export const ExperienceSection: React.FC = () => {
  const education = TIMELINE_ITEMS.filter((item) => item.category === 'education');
  const experience = TIMELINE_ITEMS.filter((item) => item.category === 'experience');
  const leadership = TIMELINE_ITEMS.filter((item) => item.category === 'leadership');

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-border-glass"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
            Background
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Education &amp; Experience
          </h2>
        </div>
        <p className="text-sm text-text-muted max-w-md">
          Combining enterprise Java/Spring engineering at Mphasis, project planning at MEC Tech,
          and an MBA in AI &amp; Data Science at TAPMI Manipal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Work Experience */}
        <div className="card-surface rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-border-glass">
            <Briefcase className="w-5 h-5 text-primary-container" />
            <h3 className="font-display text-lg font-bold text-text-primary">
              Professional Experience
            </h3>
          </div>
          <div className="space-y-2">
            {experience.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Education & Leadership */}
        <div className="space-y-6">
          <div className="card-surface rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-border-glass">
              <GraduationCap className="w-5 h-5 text-accent-secondary" />
              <h3 className="font-display text-lg font-bold text-text-primary">Education</h3>
            </div>
            <div className="space-y-2">
              {education.map((item) => (
                <ExperienceCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {leadership.length > 0 && (
            <div className="card-surface rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-border-glass">
                <Users className="w-5 h-5 text-accent-success" />
                <h3 className="font-display text-lg font-bold text-text-primary">
                  Leadership &amp; Volunteering
                </h3>
              </div>
              <div className="space-y-2">
                {leadership.map((item) => (
                  <ExperienceCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
