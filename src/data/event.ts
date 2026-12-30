// Event facts for Ring in the Spring.
// Change details here and they update everywhere on the page.
//
// In `who` and `answer` text, [[Label]] becomes a link to the event email
// address with "Label" as its text, and [[email]] becomes a link that shows
// the address itself.

export const event = {
  name: 'Ring in the Spring',
  club: 'Argonaut Rowing Club',
  // What sign-ups agree to hear about. Must match consent_text on the mailing list in Supabase.
  emailsAbout: 'Ring in the Spring, other club events, news and offers',
  email: 'events@argonautrowingclub.com',

  date: 'Saturday, February 27, 2027',
  city: 'Toronto',

  venue: {
    room: 'The Henley Room',
    name: 'Argonaut Rowing Club',
    address: '1225 Lake Shore Blvd W, Toronto, ON M6K 3C1',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=1225+Lake+Shore+Blvd+W+Toronto',
  },

  price: {
    team: '$80',
    each: '$20',
  },

  schedule: [
    { time: '7:30 am', text: 'Check-in opens. Come an hour before your race.' },
    { time: '8:30 am', text: 'First race.' },
  ],

  bring: ['Photo ID for everyone on the team', 'Tops in a matching colour or pattern'],

  provided: [
    '8 race ergs, and 10 more to warm up on',
    'Food and drinks on sale in the Henley Room',
    'Free parking in the public lot directly west of the club',
  ],

  races: [
    { name: 'Novice', who: 'Never competed at an erg event? Start here.', distance: '4,000 m' },
    { name: 'Open', who: 'Any age, and teams that mix age groups', distance: '8,000 m' },
    { name: 'Masters', who: '30 or older on December 31, 2027', distance: '8,000 m' },
    { name: 'U19', who: 'Born 2008 or later', distance: '8,000 m' },
    { name: 'U17', who: 'Born 2010 or later', distance: '8,000 m' },
    {
      name: 'Para',
      who: 'Any age, mixed teams. Ergs can be adapted. [[Email us]] about access.',
      distance: '8,000 m',
    },
  ],

  questions: [
    {
      question: 'Do I need to have rowed before?',
      answer:
        'No. If you’ve never competed at an erg event, you can enter Novice and race 4,000 metres. You can also take on the full distance.',
    },
    {
      question: 'Can we mix clubs?',
      answer: 'Yes. Teams can come from different clubs, or from no club at all.',
    },
    {
      question: 'What if I don’t have four people?',
      answer: 'Sign up anyway. There’s still time to find the rest of your team.',
    },
    {
      question: 'Is there adaptive equipment?',
      answer:
        'Race ergs can be adapted for the Para race. Email [[email]] and tell us what you need.',
    },
  ],

  photoCredit: {
    name: 'Riyad Parvez',
    handle: '@parallax.vi3w',
    url: 'https://www.instagram.com/parallax.vi3w/',
  },
} as const;

// The words at the top of the page. Each headline entry is one line.
export const hero = {
  headline: ['Pull hard.', 'Swap fast.'],
  copy: 'Four of you, one erg, 8,000 metres. Take turns, cheer like mad, and beat everyone else to the finish. Rowers, gym crews and first-timers all welcome.',
  nudge: 'No team yet? Sign up anyway. All we need is your name and email.',
};
