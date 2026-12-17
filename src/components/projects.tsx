
import Image from "next/image";

const projects = [
  {
    number: "01",
    category: "BLUE TEAM RESEARCHES",
    title: "Researches",
    description:
      "A repository featuring various research projects and studies related to Security Operations Center (SOC) processes and operations. All studies are organized and numbered for easy navigation, with relevant screenshots provided to support the documentation.",
    image: "/images/projects/proje-5.png",
    technologies: ["Cyber Security", "SIEM", "Windows Security"],
  },
  {
    number: "02",
    category: "SIEM - BLUE TEAM",
    title: "WAZUH Home Lab",
    description:
      "A SIEM laboratory built using Wazuh and two separate servers: Linux and Windows Server 2025. The environment is further enhanced with Active Directory and Sysmon integrations. Various security events were simulated, while collected logs were monitored and analyzed through the Wazuh dashboard.",
    image: "/images/projects/proje-2.png",
    technologies: ["Sysmon", "Wazuh", "SIEM/XDR", "Active Directory", "Server Manager", "Linux", "Windows Server 2025"],
  },
  {
    number: "03",
    category: "NETWORK TRAFFIC ANALYSIS",
    title: "Analysis with Wireshark",
    description:
      "Network traffic analysis conducted using Wireshark and Zeek to observe network communications and protocol behavior. Pre-captured PCAP files were used to examine and analyze different network traffic scenarios.",
    image: "/images/projects/proje-3.png",
    technologies: ["Wireshark", "Mitre Attack"],
  },
  {
    number: "04",
    category: "IOC ANALYSIS",
    title: "Analysis with VirusTotal",
    description:
     "In this project, I explored VirusTotal for IOC analysis and threat intelligence by investigating file hashes, IP addresses, domains, and URLs. I analyzed detection results, threat reputation, and suspicious indicators to understand how VirusTotal supports threat investigation and SOC operations.",
    image: "/images/projects/virustotal.jpg",
    technologies: ["IoC", "VirusTotal"],
  },
  {
    number: "05",
    category: "BLUE TEAM / SIEM",
    title: "SPLUNK Home Lab",
    description:
       "This project focuses on building a **Splunk-based home lab** to practice SIEM operations, log analysis, threat detection, and security monitoring. It simulates real-world SOC workflows by analyzing Windows logs, identifying suspicious activities, and mapping detections to the MITRE ATT&CK framework.",
    image: "/images/projects/splunk.png",
    technologies: ["Splunk", "Mitre Attack", "Sysmon", "Hayabusa"],
  },
  {
    number: "06",
    category: "DETECTION ENGINEERING",
    title: "Sigma Rule Development",
    description:
     "This project focuses on **Detection Engineering using Sigma and Splunk**. I converted Sigma rules into Splunk SPL queries using `sigma-cli`, tested detections with Windows Sysmon telemetry, and configured scheduled alerts in Splunk to identify suspicious process executions.",
    image: "/images/projects/sigmarules.png",
    technologies: ["Splunk", "Sigma"]
  },
  {
    number: "07",
    category: "Mitre Attack Learning Platform",
    title: "MATRIX",
    description:
 "I believe that learning is always easier when it involves visual memory. For this reason, I developed the MATRIX platform to make learning the MITRE ATT&CK framework easier. It covers 15 categories, 227 main techniques, and 479 sub-techniques. When you click on a main technique, its sub-techniques appear in the detail panel on the right, alongside the description of the main technique itself. Initially, I pulled the data from English-language sources, but I wanted to make the content more concise and provide it in Turkish. To achieve this, I drafted descriptions for every main and sub-technique and compiled them into a file.",
    image: "/images/projects/proje-7.jpeg",
    technologies: ["Mitre Attack", "TypeScript", ]
  }
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#faf9fc] px-6 pb-10 py-10 text-[#17151d] md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Selected Projects
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.number} className="group">

              <div className="relative aspect-[16/10] overflow-hidden bg-[#eeedf1]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs tracking-widest text-purple-600">
                    {project.category} / {project.number}
                  </span>

                  <span className="h-px w-10 bg-gray-300 transition-all duration-300 group-hover:w-16 group-hover:bg-purple-600" />
                </div>

                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-500">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-gray-200 px-3 py-1.5 text-[11px] tracking-wide text-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
