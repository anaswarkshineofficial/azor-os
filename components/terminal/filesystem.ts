export type FileSystemNode = {
  type: "directory" | "file";
  children?: Record<string, FileSystemNode>;
  content?: string[];
};

export const filesystem: FileSystemNode = {
  type: "directory",
  children: {
    home: {
      type: "directory",
      children: {
        user: {
          type: "directory",
          children: {
            about: { type: "file", content: [
              "AZOR OS  /  ABOUT",
              "────────────────────────────────────────────────────────",
              "",
              "Anaswar K Shine is a cybersecurity enthusiast and",
              "full stack developer focused on secure systems,",
              "networking, ethical hacking, and modern web development.",
              "",
              "The goal is simple:",
              "Build secure systems.",
              "Build useful technology.",
              "Keep learning.",
              "",
              "Location            Kerala, India",
            ] },
            skills: { type: "file", content: [
              "AZOR OS  /  TECHNICAL SKILLS",
              "────────────────────────────────────────────────────────",
              "",
              "CYBERSECURITY",
              "  Ethical Hacking        ███████████████████  95%",
              "  Network Security       ██████████████████   90%",
              "  Penetration Testing    █████████████████    85%",
              "",
              "DEVELOPMENT",
              "  Python                 ██████████████████   90%",
              "  Next.js                █████████████████    85%",
              "  React                  ████████████████     80%",
              "",
              "SYSTEMS",
              "  Networking             ██████████████████   90%",
              "  Linux                  █████████████████    85%",
            ] },
            projects: { type: "file", content: [
              "AZOR OS  /  PROJECTS",
              "────────────────────────────────────────────────────────",
              "",
              "[01] AI-Based Network Intrusion Detection System",
              "     Machine Learning / Deep Learning / Network IDS",
              "",
              "[02] Halo Solis Website",
              "     Modern web platform for a solar company",
              "",
              "[03] AzorOS Portfolio",
              "     Interactive terminal-based portfolio",
              "",
              "[04] Discord Management Bot",
              "     Python / Discord.py / Server Automation",
            ] },
            social: { type: "file", content: [
              "AZOR OS  /  SOCIAL",
              "────────────────────────────────────────────────────────",
              "",
              "GitHub",
              "LinkedIn            linkedin.com/in/anaswar-k-shine-41714b409/",
              "Instagram           @azoraeu",
              "Medium              @",
              "",
              "Note: Add verified profile URLs before publishing.",
            ] },
            contact: { type: "file", content: [
              "AZOR OS  /  CONTACT",
              "────────────────────────────────────────────────────────",
              "",
              "Name                Anaswar K Shine",
              "Location            Kerala, India",
              "Email               anaswarkshine07@gmail.com",
              "",
              "For business, collaboration, or project enquiries,",
              "please use the contact information above.",
            ] },
          },
        },
      },
    },
  },
};
