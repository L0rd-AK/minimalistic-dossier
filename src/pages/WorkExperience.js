import { Helmet } from "react-helmet-async";

function WorkExperience() {
  // Grouped LinkedIn-style: one company, multiple roles listed newest first,
  // joined by a vertical timeline.
  const experiences = [
    {
      company: "CSL Software Resources Ltd.",
      // Demo of what I shipped here; the company name links to it in a new tab.
      videoUrl: "https://youtu.be/axmDJGTwOOM",
      employmentType: "Full-time",
      totalPeriod: "Feb 2026 - Present",
      roles: [
        {
          title: "Programmer",
          period: "[01/09/2026 - Present]",
          details: "Promoted from Trainee Programmer to Programmer.",
          current: true,
        },
        {
          title: "Trainee Programmer",
          period: "[22/02/2026 - 31/08/2026]",
          details: "Joined on 22 February, 2026 as a Trainee Programmer.",
          current: false,
        },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Amit - Work Experience</title>
        <meta
          name="description"
          content="This page highlights Amit Kumar Ghosh's professional work experience, including his current role as a Programmer at CSL Software Resources Ltd., promoted from Trainee Programmer."
        />
        <meta property="og:title" content="Amit Kumar Ghosh | Work Experience" />
        <meta
          property="og:description"
          content="This page highlights Amit Kumar Ghosh's professional work experience, including his current role as a Programmer at CSL Software Resources Ltd., promoted from Trainee Programmer."
        />
        <link rel="canonical" href="https://amitkumarghosh.vercel.app/work-experience" />
      </Helmet>

      <div className="p-4 sm:p-8 bg-gray-50 shadow-sm rounded-lg">
        <h1 className="text-xl font-bold uppercase mb-4 text-blue-700 border-b border-gray-300 pb-2">
          Work Experience
        </h1>

        <div className="space-y-6">
          {experiences.map((experience) => (
            <div
              key={experience.company}
              className="p-4 hover:bg-blue-50 rounded-md transition-colors"
            >
              {/* Company header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 mb-4">
                <div>
                  <h2 className="font-bold text-gray-900">
                    {experience.videoUrl ? (
                      <a
                        href={experience.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Watch what I shipped here (opens YouTube in a new tab)"
                        className="hover:underline underline-offset-2"
                      >
                        {experience.company}
                      </a>
                    ) : (
                      experience.company
                    )}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {experience.employmentType} · {experience.roles.length} roles
                  </p>
                </div>
                <p className="text-purple-600 italic">[{experience.totalPeriod}]</p>
              </div>

              {/* Roles timeline */}
              <ol className="relative ml-2">
                {experience.roles.map((role, index) => {
                  const isLast = index === experience.roles.length - 1;
                  return (
                    <li key={role.title} className="relative pl-6 pb-5 last:pb-0">
                      {!isLast && (
                        <span
                          className="absolute left-[5px] top-4 -bottom-1.5 w-0.5 bg-gray-400"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 ${
                          role.current
                            ? "bg-blue-600 border-blue-600"
                            : "bg-white border-gray-400"
                        }`}
                        aria-hidden="true"
                      />

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-4">
                        <div className="md:col-span-2">
                          <h3 className="font-bold text-blue-600">
                            {role.title}
                            {role.current && (
                              <span className="ml-2 align-middle text-xs font-normal text-green-700 border border-green-600 rounded px-1">
                                current
                              </span>
                            )}
                          </h3>
                          <p className="text-gray-700">{role.details}</p>
                        </div>
                        <div className="flex items-start justify-start md:justify-end">
                          <p className="text-purple-600 italic text-sm">{role.period}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default WorkExperience;
