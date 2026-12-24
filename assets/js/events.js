/* Talks, webinar, headshots and judging, in one place. Replace each [PLACEHOLDER].

   Anything that still has a [PLACEHOLDER] shows only in the local preview, marked in
   orange. On the public site it stays hidden until it is filled in, so sections can be
   completed one at a time. Only list things that really happened or are confirmed.

   To add another talk or panel, copy an entry. `when` is 'upcoming' or 'past'.
   Links and photos are optional: delete a line that will never apply. */
window.EVENTS = {

  // 1. Webinar: the large feature on Speaking
  webinar: {
    title: 'Agents That Act',
    host: 'AllianceTek',
    date: '4 December 2026',
    about: 'How to build, secure and scale AI agents in the enterprise, and why a wrong answer becomes a wrong action once an agent can act on it.',
    points: [
      'Ground every answer in your own data with RAG.',
      'Treat MCP servers like production code: scoped, authenticated and well described.',
      'Keep a human on every action.'
    ],
    recording: '[RECORDING LINK]',
    slides: 'https://claude.ai/artifact/1skRzxkPPqswqGP435bzGE'
  },

  // 2. Talks: the list on Speaking. The first upcoming one is also "Next" on Home and Speaking.
  talks: [
    // No upcoming talk yet. To add one, remove the // and fill it in:
    // { when: 'upcoming', date: '[DATE]', kind: 'Speaking', title: '[EVENT]', detail: '[CITY OR ONLINE]. \u201c[TALK TITLE]\u201d' },
    { when: 'past', date: '4 Dec 2026', kind: 'Webinar', title: 'Agentic AI Powered Digital Transformation', detail: 'AllianceTek, online. \u201cAgents That Act: building, securing and scaling AI agents in the enterprise\u201d', link: { label: 'Slides', href: 'https://claude.ai/artifact/1skRzxkPPqswqGP435bzGE' } }
  ],

  // 3. Headshots: files live in assets/images/headshots/. `focus` keeps the face in frame.
  //    They show in black and white, with color on hover.
  headshots: [
    { src: 'assets/images/headshots/pulin-prabhu-1.jpg', alt: 'Pulin Prabhu smiling in a light blue quarter-zip sweater', focus: '55% 50%' },
    { src: 'assets/images/headshots/pulin-prabhu-2.jpg', alt: 'Pulin Prabhu in a dark gray suit jacket and white shirt', focus: '53% 50%' },
    { src: 'assets/images/headshots/pulin-prabhu-3.jpg', alt: 'Pulin Prabhu smiling in a gray suit jacket against a blue background', focus: '56% 50%' }
  ],

  // 4. Judging: nothing to show yet, so the panels section and the menu link stay hidden.
  //    To add an event, remove the // from an entry and fill it in. Both come back by themselves.
  judging: [
    // { when: 'upcoming', date: '[DATE]', kind: 'Judge', title: '[EVENT]', detail: '[CITY]. [ENTRIES OR ATTENDEES].' },
    // { when: 'past', date: '[DATE]', kind: 'Judge', title: '[EVENT]', detail: '[CITY]. [ENTRIES OR ATTENDEES].', link: { label: 'Source', href: '[SOURCE LINK]' } }
  ],

  // 5. Photos from judging events: paths such as 'assets/images/judging-1.jpg'
  judgingPhotos: [],

  // 6. Leadership page. Only the photos are still to come: put the files in
  //    assets/images/ and replace each '[Photo: ...]' with its path. For several photos
  //    of one event, use a list: [{ src: 'path', alt: 'what it shows' }, ...]. Add
  //    focus: '50% 0%' to keep the top of a tall photo in frame.
  leadership: {

    // Positions held, newest first
    roles: [
      { date: '2023–24', org: 'Buddy Connect, Texas A&M', title: 'Vice President of Operations',
        detail: 'One of two operations VPs for a program that pairs incoming students with returning ones.',
        link: { label: 'About the program', href: '../work/post.html?p=buddy-connect' } },
      { date: 'Jan 2019 – Jul 2021', org: 'TEDx SPIT', title: 'Licensee and Curator',
        detail: 'Helped line up and onboard the speakers, kept on-ground operations running, and worked on social media with the team. The videos have passed 5M total views.',
        link: { label: 'TEDx SPIT', href: 'https://tedx.spit.ac.in' } },
      { date: 'Jul 2019 – Jun 2020', org: 'Student Council, S.P.I.T.', title: 'Secretary',
        detail: 'Led 200 students running tech, cultural and sports events. Proceeds and sponsorships helped provide artificial limbs with the Ratna Nidhi Charitable Trust.' },
      { date: 'Jul 2019 – Jun 2020', org: 'S.P.I.T.', title: 'Research and Teaching Assistant',
        detail: 'Managed a research team, wrote assignments and ran doubt-solving sessions. Led the move to online teaching in 30 days when COVID-19 hit.' },
      { date: 'Jul 2018 – May 2019', org: 'FACE, S.P.I.T.', title: 'Technical and Creative Head',
        detail: 'Events and technical workshops for the computer engineering department, under the guidance of Dr. Surekha Dholay.' },
      { date: 'Aug 2017 – Jun 2018', org: 'CSI-SPIT', title: 'Committee Member',
        detail: 'Workshops and a hackathon for second and third-year computer engineering students.' },
      { date: 'Jul 2017 – Jun 2018', org: 'SPark, S.P.I.T.', title: 'Correspondent, Photography and Digital Communication',
        detail: 'Assigned photographers to every event in the college for its editorial.' }
    ],

    // Events. The same `kind` is grouped under one heading, in this order.
    // `more` adds a button that opens a hidden panel on the page, such as the TEDx talks.
    events: [
      { kind: 'Talks and festivals', title: 'TEDx SPIT', date: '2019–21', place: 'Mumbai', people: '5M+ video views',
        detail: 'Speakers included actors Ayush Mehra and Sumeet Vyas, rapper Kaam Bhari, film distributor Aakshaye Rathi and AI expert Ali Mustafa Shaikh.',
        part: 'Held the license and curated, from speakers to on-ground operations.', photo: [
          { src: 'assets/images/leadership/tedx-team.jpg', alt: 'The TEDx SPIT team on stage with speakers, behind large TEDx SPIT letters' },
          { src: 'assets/images/tedx/pulin-curator.jpg', alt: 'TEDx SPIT card reading Pulin Prabhu, Licensee and Curator' }
        ], link: { label: 'Every edition', href: 'https://tedx.spit.ac.in' },
        more: { id: 'tedxTalks', label: 'Watch the 2019 talks' } },
      { kind: 'Talks and festivals', title: 'Oculus, the college fest', date: '2019–20', place: 'Mumbai', people: 'a team of 200 students',
        detail: 'Tech, cultural and sports events that raised funds for artificial limbs.',
        part: 'Led the creative and cinematography team, and designed the fest’s website, app and branding.', photo: [
          { src: 'assets/images/leadership/oculus-cheering.jpg', alt: 'Two organizers cheering under string lights at Oculus' },
          { src: 'assets/images/leadership/oculus-backstage.jpg', alt: 'An organizer with a headset and radio, smiling with a guest backstage at Oculus', focus: '50% 6%' }
        ],
        link: { label: 'Read the proposal', href: '../work/post.html?p=oculus' } },
      { kind: 'Talks and festivals', title: 'Virtual Stock Market', date: '2018–19', place: 'Oculus, Mumbai', people: '500+ students over two days',
        detail: 'A trading game where events in the story moved the share prices. Run with CtrlS Datacenters.',
        part: 'Head of Event.', photo: [
          { src: 'assets/images/leadership/vsm-crowd.jpg', alt: 'A packed hall at S.P.I.T. watching the Virtual Stock Market under a Techno Cultural banner' },
          { src: 'assets/images/leadership/vsm-team.jpg', alt: 'Eight members of the Virtual Stock Market team, most in Oculus 2019 shirts' }
        ] },

      { kind: 'Hackathons and workshops', title: '24-hour hackathon', date: '2017–18', place: 'CSI-SPIT, Mumbai', people: '100+ participants',
        detail: 'A full day and night of building for engineering students.',
        part: 'Coordinated the event.', photo: [
          { src: 'assets/images/leadership/hackathon-hall.jpg', alt: 'A full auditorium listening to a speaker at the podium during the hackathon' },
          { src: 'assets/images/leadership/hackathon-team.jpg', alt: 'A team talking through an idea around a laptop during the hackathon' }
        ] },
      { kind: 'Hackathons and workshops', title: 'Developer workshops', date: '2017–18', place: 'CSI-SPIT, Mumbai',
        detail: 'C, Git and GitHub, Python, backend and Android development, for second and third-year students.',
        part: 'Helped organize the series.', photo: [
          { src: 'assets/images/leadership/developer-workshop.jpg', alt: 'Students with laptops following a workshop in a Computer Engineering lab', focus: '50% 100%' },
          { src: 'assets/images/leadership/developer-workshop-group.jpg', alt: 'A large group of students laughing together around a trophy outside the Computer Engineering department', focus: '50% 70%' }
        ] },

      { kind: 'Community and causes', title: 'S.P.I.T. Marathon', date: '2019', place: 'Juhu Beach to Bhavans Campus', people: '700+ participants',
        detail: 'A 5 km run for animal welfare.',
        part: 'Worked with the Mumbai Police to get permissions, and shot the video.',
        photo: 'assets/images/leadership/marathon-runners.jpg', alt: 'Runners with race bibs on a Mumbai street during the S.P.I.T. Marathon',
        link: { label: 'Watch the video', href: 'https://www.youtube.com/watch?v=gHJh9Ruzimg' } },
      { kind: 'Community and causes', title: 'Beach and river clean-ups', date: '2018–19', place: 'UN Environment Programme, Mumbai',
        detail: 'Weekly clean-ups and awareness drives at Dana Pani Beach, Versova Beach and the Mithi River, plus World Environment Day campaigns against single-use plastic.',
        part: 'Volunteer, helping Advocate Afroz Shah clear plastic from Mumbai’s beaches.', photo: [
          { src: 'assets/images/leadership/cleanup-plastic.jpg', alt: 'Volunteers in gloves carrying a load of plastic and nets off a muddy shore' },
          { src: 'assets/images/leadership/cleanup-group.jpg', alt: 'A large group of student volunteers gathered near the beach' },
          { src: 'assets/images/leadership/cleanup-banner.jpg', alt: 'Student volunteers among trees with a Sardar Patel Institute of Technology banner' }
        ] },
      { kind: 'Community and causes', title: 'Welcome event and treasure hunt', date: '2018–19', place: 'FACE, Mumbai',
        detail: 'A first day for the class of 2022, followed by a hunt across the whole campus.',
        part: 'Organized with the FACE team.', photo: [
          { src: 'assets/images/leadership/welcome-event.jpg', alt: 'Speaking at the podium during the FACE welcome event' },
          { src: 'assets/images/leadership/treasure-hunt.jpg', alt: 'Two students working out a clue with a phone and notebook during the treasure hunt' }
        ] },
      { kind: 'Community and causes', title: 'Treks, trips and a sports cup', date: '2018–19', place: 'Karnala, Rajasthan and Mumbai',
        detail: 'A trek to Karnala, a trip to Rajasthan, a sports cup within the department, and a farewell for the class of 2019.',
        part: 'Organized with the FACE team.', photo: [
          { src: 'assets/images/leadership/karnala-trek.jpg', alt: 'Students with backpacks between the mossy stone walls of a hill fort on a trek', focus: '68% 50%' }
        ] }
    ]
  }
};
