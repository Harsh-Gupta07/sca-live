# SCALive

Responsive course explorer for Sharma Computer Academy. Open index.html in a browser or serve the folder as a static site. No build step, account or API key is needed.

## Content

The 12 courses in courses.js link to the institute's own course pages. Batch schedules, admissions, fees and enquiries remain on https://scalive.in/. Review course links, modes and the homepage statistics with the academy before a production launch. The recommendation quiz runs locally without collecting personal data.

The institute's website supplied the academy logos, company logos, course artwork, store badges and student pictures. See assets/provenance.json for source URLs. The company strip shows places where alumni work and does not imply recruitment partnerships. The robot is an original AI-generated illustration.

## Design and testing

The short course finder and topic filters were informed by reviewing [Scaler Academy](https://www.scaler.com/academy/) and [GeeksforGeeks Courses](https://www.geeksforgeeks.org/courses). No competitor assets are used.

Test at 320, 390, 768, 1024 and 1440 CSS pixels. Check the menu, course search, topic selection, show-all control, both quiz paths, Escape, and reduced motion. Check external links before each release.

## Dependencies

GSAP and ScrollTrigger are served locally under the [GSAP license](https://gsap.com/standard-license/). Plus Jakarta Sans and Devicon license files are in vendor. Brand marks belong to their respective owners.
