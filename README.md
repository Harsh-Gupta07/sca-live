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

## Scroll scenes and credits

The classroom background is a generated illustration, not a photograph of the premises. Scrolling moves the Three.js camera through a modelled lab. Reduced-motion users can opt in with the lab button. Without WebGL the page falls back to a CSS perspective code panel. GSAP moves the mascot in the course guidance section. The company strip pauses on hover and keyboard focus.

- Faculty portraits and placement marks from https://www.scalive.in/courses/cohort and https://www.scalive.in/courses/genai
- Instructor roles from https://scalive.in/instructor and the GenAI course team. Afroz Aalam spelling supplied by the academy representative.
- Testimonial summaries and corresponding portraits from https://scalive.in/
- Google wordmark from https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png
- Additional colour marks from Wikimedia Commons (HCLTech-new-logo.svg, Amdocs-2017-brand-mark.svg) and Wikipedia (Mphasis_logo.svg, Larsen%26Toubro_logo.svg).

## Classroom build

The bundled script is included for direct local preview. To rebuild after editing lab.js, install three@0.187.0 and esbuild@0.28.2 and run npx esbuild lab.js --bundle --minify --outfile=vendor/lab.min.js. Three.js is MIT licensed.

Academy history and locations were checked against https://scalive.in/about-us and https://scalive.in/contact. The 3D environment is illustrative.
## Student journey and featured batches

The scroll sequence illustrates a fictional student learning Java and receiving an offer. It does not promise placement. JavaVerse AI's trending status and 700+ enrolment figure were supplied by the institute representative. Update the enrolment field in courses.js when the number changes. The count is not connected to a live registration service.
