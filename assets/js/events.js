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
    about: 'A session on connecting AI agents to company systems, and on what has to be in place before you do.',
    points: [
      'Give the model your own documents to look in, so it is not answering from memory.',
      'Hold an MCP server to the standard of any production code: limited access, a login, clear descriptions.',
      'Put a person on every step that cannot be undone.'
    ],
    article: '../work/post.html?p=agents-that-act',
    recording: '[RECORDING LINK]',
    slides: 'https://claude.ai/artifact/1skRzxkPPqswqGP435bzGE'
  },

  // 2. Talks: the list on Speaking. The first upcoming one is also "Next" on Home and Speaking.
  talks: [
    // No upcoming talk yet. To add one, remove the // and fill it in:
    // { when: 'upcoming', date: '[DATE]', kind: 'Speaking', title: '[EVENT]', detail: '[CITY OR ONLINE]. \u201c[TALK TITLE]\u201d' },
    { when: 'past', date: '4 Dec 2026', kind: 'Webinar', title: 'Agentic AI Powered Digital Transformation', detail: 'AllianceTek, online. My session was \u201cAgents That Act\u201d, described above.' }
  ],

  // 3. Headshots: files live in assets/images/headshots/. `focus` keeps the face in frame.
  //    They show in black and white, with color on hover.
  headshots: [
    { src: 'assets/images/headshots/pulin-prabhu-1.jpg', alt: 'Pulin P Prabhu smiling in a light blue quarter-zip sweater', focus: '55% 50%' },
    { src: 'assets/images/headshots/pulin-prabhu-2.jpg', alt: 'Pulin P Prabhu in a dark gray suit jacket and white shirt', focus: '53% 50%' },
    { src: 'assets/images/headshots/pulin-prabhu-3.jpg', alt: 'Pulin P Prabhu smiling in a gray suit jacket against a blue background', focus: '56% 50%' }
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
        detail: 'I shared the operations role with one other student. The program gives new students a returning student to turn to.',
        link: { label: 'Read about the program', href: '../work/post.html?p=buddy-connect' } },
      { date: '2019–20', org: 'TEDxSPIT', title: 'Licensee and Curator, 2020 edition',
        detail: 'I held the license for the third edition of this independently organized event, and curated it with a student team.',
        link: { label: 'Visit the TEDxSPIT site', href: 'https://tedx.spit.ac.in' } },
      { date: '2019', org: 'TEDxSPIT', title: 'Event Manager, 2019 edition',
        detail: 'One of three event managers, a year before I took on the license.' },
      { date: '2019–20', org: 'S.P.I.T.', title: 'Teaching Assistant, data structures',
        detail: 'Lab sessions for the data structures course, such as one on divide and conquer and binary search.' },
      { date: '2018–19', org: 'Viacom18 Campus Inc.', title: 'Campus Entertainment Officer',
        detail: 'For a year I represented Viacom18 on campus, for channels including MTV, Vh1 and Comedy Central. The work was social media, a presence at events, and permissions.' },
      { date: 'Jul 2018 – May 2019', org: 'FACE, S.P.I.T.', title: 'Technical and Creative Head',
        detail: 'Workshops and social events for the computer engineering department.' },
      { date: 'Aug 2017 – Jun 2018', org: 'CSI-SPIT', title: 'Committee Member',
        detail: 'I helped with workshops and a hackathon.' },
      { date: 'Jul 2017 – Jun 2018', org: 'SPark, S.P.I.T.’s magazine', title: 'Correspondent, Photography and Digital Communication',
        detail: 'I assigned student photographers to college events.' }
    ],

    // Events. The same `kind` is grouped under one heading, in this order.
    // `more` adds a button that opens a hidden panel on the page, such as the TEDx talks.
    events: [
      { kind: 'Talks and festivals', title: 'TEDxSPIT 2020, Breakthrough', date: '6 and 7 Nov 2020', place: 'Online', people: 'six speakers',
        detail: 'The third edition, planned with a hall in mind and held online. The speakers were actors Anjali Barot, Pratik Gandhi and Rudhraksh Jaiswal, photographer Tushar Mahajan, para swimmer Shams Aalam and Dr. Dilip Pawar.',
        part: 'Licensee and Curator.', photo: 'assets/images/tedx/pulin-curator.jpg', alt: 'TEDxSPIT card that reads: Pulin Prabhu, Licensee and Curator',
        link: { label: 'Read the college magazine’s report', href: 'https://spark.spit.ac.in/tedx-s-p-i-t-2020/' } },
      { kind: 'Talks and festivals', title: 'TEDxSPIT 2019, Illuminate Excellence', date: '2019', place: 'Mumbai', people: 'eight speakers',
        detail: 'Subjects ran from cinema after streaming to living with a stutter and gathering data for machine learning. By December 2026 the eight recordings had passed 6 million views between them.',
        part: 'One of three event managers.', photo: 'assets/images/leadership/tedx-team.jpg', alt: 'A group in lanyards on a dark stage, standing and kneeling behind large red and white TEDxSPIT letters',
        link: { label: 'See every edition', href: 'https://tedx.spit.ac.in' },
        more: { id: 'tedxTalks', label: 'Watch the eight talks' } },
      { kind: 'Talks and festivals', title: 'Oculus 2019', date: '18 to 20 Jan 2019', place: 'S.P.I.T., Mumbai',
        detail: 'A three-day techno-cultural festival run by students. Its donation drive with the Ratna Nidhi Charitable Trust collected 2,186 garments and 221 pairs of spectacles in October 2018.',
        part: 'Creative work for the festival.', photo: [
          { src: 'assets/images/leadership/oculus-cheering.jpg', alt: 'Two people in dark shirts calling out through cupped hands, under strings of lights' },
          { src: 'assets/images/leadership/oculus-backstage.jpg', alt: 'Two people smiling indoors, one with a headset and a radio', focus: '50% 6%' }
        ],
        link: { label: 'Read my plan for the next one', href: '../work/post.html?p=oculus' } },
      { kind: 'Talks and festivals', title: 'Virtual Stock Market', date: '19 and 20 Jan 2019', place: 'at Oculus, S.P.I.T.', people: '392 players',
        detail: 'A trading game in which each turn of a story moved the share prices.',
        part: 'Executive Head of the team that ran it.', photo: [
          { src: 'assets/images/leadership/vsm-crowd.jpg', alt: 'A crowd seen from behind, filling the entrance of Sardar Patel Institute of Technology and facing a screen' },
          { src: 'assets/images/leadership/vsm-team.jpg', alt: 'Eight people in a row, most in white Oculus shirts, with a projector in front of them' }
        ],
        link: { label: 'Read the college magazine’s report', href: 'https://spark.spit.ac.in/oculus-technical-and-featured-events/' } },

      { kind: 'Hackathons and workshops', title: '24-hour hackathon', date: '2017–18', place: 'CSI-SPIT, Mumbai',
        detail: 'Engineering students built through a day and a night.',
        part: 'I coordinated the event with the CSI committee.', photo: [
          { src: 'assets/images/leadership/hackathon-hall.jpg', alt: 'Students in an auditorium listening to a speaker at a podium' },
          { src: 'assets/images/leadership/hackathon-team.jpg', alt: 'Students around a table with a laptop and a notebook, talking something through' }
        ] },
      { kind: 'Hackathons and workshops', title: 'Developer workshops', date: '2017–18', place: 'CSI-SPIT, Mumbai',
        detail: 'Sessions on C, Python, Git and GitHub, backend and Android, for students in their second and third years.',
        part: 'I helped organize the series.', photo: 'assets/images/leadership/developer-workshop.jpg', alt: 'Students with laptops in a computer lab, looking toward the front' },

      { kind: 'Community and causes', title: 'S.P.I.T. Marathon', date: '17 Feb 2019', place: 'Juhu Beach to Bhavans Campus', people: '700+ registrations',
        detail: 'A 5 km run for animal welfare, with the Rotaract Club of S.P.I.T. and P.A.W.S.',
        part: 'Organizer. I also filmed it with a batchmate.',
        photo: 'assets/images/leadership/marathon-runners.jpg', alt: 'Runners on a city street, some with yellow race bibs',
        link: { label: 'Watch the film', href: 'https://www.youtube.com/watch?v=gHJh9Ruzimg' } },
      { kind: 'Community and causes', title: 'Beach and river clean-ups', date: 'Jan to Apr 2019', place: 'Dana Pani beach and the Mithi River, Mumbai', people: 'eleven sessions',
        detail: 'Nine sessions on the beach and two by the river, where groups first went door to door to talk about sorting waste.',
        part: 'Volunteer with Afroz Shah’s clean-up movement.', photo: [
          { src: 'assets/images/leadership/cleanup-plastic.jpg', alt: 'Volunteers in gloves standing with a pile of nets and plastic on a muddy, rocky shore' },
          { src: 'assets/images/leadership/cleanup-group.jpg', alt: 'A large group posing on open ground, with palm trees behind' }
        ] },
      { kind: 'Community and causes', title: 'Welcome event and treasure hunt', date: '2018–19', place: 'FACE, Mumbai',
        detail: 'A first day for the class of 2022, and a treasure hunt.',
        part: 'Organized with the FACE team.', photo: [
          { src: 'assets/images/leadership/welcome-event.jpg', alt: 'A person speaking at a podium, holding a phone, with a laptop beside the microphone' },
          { src: 'assets/images/leadership/treasure-hunt.jpg', alt: 'Two people comparing a phone and a notebook on a busy street' }
        ] },
      { kind: 'Community and causes', title: 'Treks, trips and a sports cup', date: '2018–19', place: 'Karnala, Rajasthan and Mumbai',
        detail: 'A hill fort, a long trip, a department sports cup and a farewell for the class of 2019.',
        part: 'Organized with the FACE team.', photo: 'assets/images/leadership/karnala-trek.jpg', alt: 'A group with backpacks between tall, moss-covered stone walls' }
    ]
  }
};
