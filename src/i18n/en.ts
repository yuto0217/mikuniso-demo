import type { Content } from './types'

/** English. Translated from ja.ts (do not add information that is not in Japanese). */
export const en: Content = {
  meta: {
    title: 'Naeba Mikuniso | A family-run minshuku by Naeba Ski Resort (sample site)',
    description:
      'A sample website for Naeba Mikuniso, a family-run minshuku near Naeba Ski Resort in Yuzawa, Niigata. Uonuma Koshihikari rice milled at the inn and a dining room overlooking the slopes.',
  },
  demo: {
    notice: 'This is a sample website created for a proposal.',
  },
  innName: 'Naeba Mikuniso',
  area: 'NAEBA · NIIGATA',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'Q&A',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Dinner and breakfast are served in our dining room overlooking the slopes. Our rice is Uonuma Koshihikari, milled at the inn.' },
    rooms: { title: 'Rooms', lead: 'We have 10 rooms, all Japanese-style. Rooms on the slope side look out on Naeba Ski Resort.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'A dining room overlooking the slopes, ski facilities, a bath and a lobby.' },
    onsen: { title: 'Hot springs', lead: '' },
    sightseeing: { title: 'Explore', lead: 'Naeba Ski Resort is right by the inn. Here are places we often recommend in every season.' },
    guide: { title: 'Before booking', lead: 'To help you enjoy your stay, here are a few things we would like you to know before you book.' },
    access: { title: 'Getting here', lead: 'On Route 17, next to the Idemitsu gas station. From Echigo-Yuzawa Station, take the bus to Asakai-kami; the inn is right by the stop.' },
    faq: { title: 'Q&A', lead: 'Questions we are often asked. Please feel free to call us about anything else.' },
    story: { title: 'Concept', lead: 'The story of a family-run minshuku in Naeba.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check this room',
    call: 'Call',
  },
  home: {
    title: ['A cozy inn that feels', 'like your hometown'],
    message: {
      heading: 'A family inn by Naeba Ski Resort',
      body: [
        'Naeba Mikuniso is a family-run minshuku near Naeba Ski Resort in Yuzawa, Niigata. We carry on the inn built by our late father and mother, and in the winter of 2026–2027 we welcome our 63rd year.',
        'We hope the inn feels like a second hometown where you can be at ease. Please relax and make yourself at home.',
      ],
      signature: '',
    },
    cards: {
      story: 'The story of a family-run minshuku in Naeba.',
      cuisine: 'Our rice is Uonuma Koshihikari, milled at the inn each day.',
      rooms: '10 Japanese-style rooms, from 6 to 12 tatami mats.',
      facilities: 'The large windows of the dining room look out on Naeba Ski Resort and Mt. Naeba.',
      sightseeing: 'Skiing in winter, Fuji Rock in summer, autumn leaves from the Dragondola.',
      guide: 'Shared toilets and bath, no air conditioning in rooms and more. Things to know before you book.',
      access: 'About 40–45 minutes by bus from Echigo-Yuzawa Station to Asakai-kami, right by the stop.',
    },
    location: {
      heading: 'By Naeba Ski Resort, Yuzawa',
      rows: [
        { label: 'From Yuzawa IC, Kan-etsu Expressway (by car)', value: 'About 30 min' },
        { label: 'From Echigo-Yuzawa Station (by bus to Asakai-kami)', value: 'About 40–45 min' },
        { label: 'To Naeba Ski Resort', value: 'Right by the inn' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'An inn built by our father and mother',
        body: ['Naeba Mikuniso is a minshuku built in Naeba by our late father and mother. Our family carries it on, and in the winter of 2026–2027 we welcome our 63rd year.'],
      },
      {
        title: 'A dining room overlooking the slopes',
        body: ['From the large windows of the dining room you can see Naeba Ski Resort and Mt. Naeba. In winter you can see the night-skiing lights at dinnertime, and winter fireworks over the New Year and on weekends.'],
      },
      {
        title: 'Koshihikari rice, milled each day',
        body: ['We buy Uonuma Koshihikari as brown rice directly from farmers and mill just enough for each day with our own rice mill. Second helpings of freshly cooked rice are free.'],
      },
      {
        title: 'Naeba through the seasons',
        body: ['Skiing in winter, Fuji Rock in summer, and autumn leaves seen from the Dragondola. We have welcomed guests who come to enjoy every season in Naeba.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: '6-mat room',
        text: 'A Japanese-style room suited to small groups.',
        size: '6 tatami mats',
        beds: 'Futon',
        capacity: '1–4 guests',
        view: '',
        facilities: ['Wi-Fi', 'TV', 'Shared toilet and bath'],
      },
      {
        type: 'washitsu',
        name: '8-, 10- and 12-mat rooms',
        text: 'Larger Japanese-style rooms for families, groups and training camps. The 8-mat room is a corner room, and the 12-mat room on the third floor is our largest.',
        size: '8, 10 or 12 tatami mats',
        beds: 'Futon',
        capacity: '8 mats: 4–6 guests; 10 and 12 mats: 5–8 guests',
        view: '',
        facilities: ['Wi-Fi', 'TV', 'Shared toilet and bath'],
      },
    ],
    amenities: {
      heading: 'Amenities and facilities',
      items: [
        'Towel and bath towel (free to borrow)',
        'Toothbrush (free at the front desk)',
        'Yukata robe (charged)',
        'Separate toilets for men and women on each floor',
        'Fridge-freezer and microwave in the third-floor hallway',
        'Smoking areas (third floor and in front of the entrance)',
      ],
    },
  },
  cuisine: {
    promises: [
      'We buy Uonuma Koshihikari as brown rice directly from farmers',
      'We mill just enough rice for each day at the inn',
      'Second helpings of freshly cooked rice are free',
      'Children can have a kids’ lunch plate on request',
    ],
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining room',
        time: '',
        text: 'When the timing is right, we may serve fish caught by the owner or crab from a Sea of Japan fish market. For children, we can prepare a kids’ lunch plate on request.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'Breakfast is also served in the dining room overlooking the slopes.',
      },
    ],
    menu: {
      heading: 'Koshihikari rice, milled each day',
      note: 'We also sell our rice at the inn.',
      items: ['First-grade, Special A Uonuma Koshihikari', 'Bought as brown rice directly from farmers', 'Milled at the inn, just enough for each day'],
    },
    allergy: {
      heading: 'Allergies',
      text: 'Please contact us about food allergies before you book.',
    },
  },
  facilities: {
    items: [
      {
        name: 'Dining room',
        hours: '',
        text: 'A dining room whose large windows look out on Naeba Ski Resort and Mt. Naeba. In winter you can see the night-skiing lights at dinnertime, and winter fireworks over the New Year and on weekends.',
      },
      {
        name: 'Ski and snowboard facilities',
        hours: '',
        text: 'Rental skis, snowboards and wear (charged, first come, first served), a drying room, a tune-up room (free wax) and sleds for children (free).',
      },
      {
        name: 'Bath',
        hours: '',
        text: 'A jet bath on the first basement floor. When it is free on weekdays, you can reserve it as a private family bath at no charge. Please ask at the front desk.',
      },
      {
        name: 'Lobby and more',
        hours: '',
        text: 'The lobby has BS television, manga, and books on wild vegetables and mushrooms. There is also a massage chair (free) and a washing machine (free detergent; please ask the staff).',
      },
    ],
  },
  plans: {
    note: 'Prices are per adult per night on weekdays (tax included). Prices differ on days before holidays, over the New Year, during Fuji Rock and at other times. For children’s rates, see Q&A.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '44-1 Mikuni, Yuzawa-machi, Minamiuonuma-gun, Niigata 949-6212',
    map: 'Map',
    mapQuery: '新潟県南魚沼郡湯沢町三国44-1',
    routes: [
      { label: 'By car (from Yuzawa)', value: 'About 20 km (30 minutes) from Yuzawa IC on the Kan-etsu Expressway via Route 17.' },
      {
        label: 'By car (from the Kanto area)',
        value: 'About 30 km (40 minutes) from Tsukiyono IC on the Kan-etsu Expressway via Route 17. About 3 km from the Mikuni Tunnel, on the right side of Route 17, next to the Idemitsu gas station.',
      },
      { label: 'By train and bus', value: 'From Echigo-Yuzawa Station (Joetsu Shinkansen), about 40–45 minutes by bus to Asakai-kami; the inn is right by the stop.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking beside the inn.' },
    shuttle: {
      heading: 'Shuttle',
      text: 'We offer a shuttle to Naeba Ski Resort (over the New Year, on weekends and holidays; also on weekdays for guests arriving by Shinkansen or local bus). Please ask us for details.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Naeba Ski Resort',
        distance: 'Right by the inn',
        text: 'You can see the slopes from our dining room. On New Year’s Eve there is a torchlight descent and winter fireworks. We offer a shuttle over the New Year, on weekends and holidays, and guests who book directly get a lift ticket discount.',
      },
      {
        name: 'Dragondola',
        distance: 'From Naeba Ski Resort',
        text: 'The gondola between Naeba and Tashiro. Enjoy a ride through the air in summer and autumn; in autumn it passes through rowan trees and other autumn colors.',
      },
      {
        name: 'Mt. Naeba, Mt. Tairappyo and Mt. Mikuni',
        distance: 'Around the inn',
        text: 'Hiking, boardwalks through skunk cabbage colonies, and mountain stream fishing.',
      },
      { name: 'Yuzawa public baths', distance: 'Yuzawa town', text: 'Day-use hot spring baths run by Yuzawa town.' },
    ],
    course: {
      heading: 'Events in Naeba through the year',
      lead: 'The main events held around the inn.',
      steps: [
        { time: 'Late July–early August', title: 'Fuji Rock Festival', text: '' },
        { time: 'August 14', title: 'Naeba Fireworks Festival', text: '' },
        { time: 'Mid-October–early November', title: 'Autumn leaves', text: 'Ride the Dragondola through the autumn colors.' },
        { time: 'December 31', title: 'Torchlight descent and winter fireworks', text: '' },
        { time: 'February', title: 'Music events', text: 'We offer a shuttle to the venue. Please ask us for details.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 15:00 (earlier if your room is ready)' },
        { label: 'Check-out', value: 'By 10:00 (until 12:00 on quiet days; 10:00 over the New Year and on weekends)' },
        { label: 'Curfew', value: '23:00 (except during events)' },
        { label: 'Payment', value: 'Credit cards (VISA, JCB, American Express, Diners, DC, Rakuten), QR code payment (AirPay)' },
        { label: 'Pets', value: 'Pets are welcome. Please tell us when you book' },
        { label: 'Day-use bath', value: 'Late December–late March and during Fuji Rock, 1,000 yen per person (800 yen after check-out)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'After booking is confirmed', value: '5% of the room charge' },
        { label: 'From 14 days before', value: '30% of the room charge' },
        { label: 'From 7 days before', value: '50% of the room charge' },
        { label: 'From 3 days before', value: '70% of the room charge' },
        { label: 'The day before', value: '80% of the room charge' },
        { label: 'On the day / no-show', value: '100% of the room charge' },
      ],
      note: 'This is the policy for bookings through Rakuten Travel. For direct bookings, please contact us.',
    },
    before: [
      { title: 'Shared toilets and bath', text: 'Rooms have no toilet or bath. There are separate toilets for men and women on each floor, and the bath is on the first basement floor.' },
      { title: 'No air conditioning in rooms', text: 'Rooms have heating only. In summer, the breeze from the windows keeps them cool.' },
      { title: 'Curfew at 23:00', text: 'Except during events, the curfew is 23:00.' },
      { title: 'Shuttle on snowy days', text: 'On days when snow clearing cannot keep up, we ask guests who came by car to drive to the ski resort themselves.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Stay and rates',
        items: [
          { q: 'What are the rates for children?', a: 'With dinner and breakfast, from 7,500 yen for junior high school students and from 6,000 yen for young children (up to the second grade of elementary school), both on weekdays, tax excluded.' },
          { q: 'Can I stay alone?', a: 'Yes. A single guest pays 500 yen extra.' },
          { q: 'Can I stay without meals?', a: 'On weekdays only, we accept room-only stays (from 7,000 yen per adult, tax excluded). Please ask us.' },
          { q: 'Can we bring our pet?', a: 'Yes, pets are welcome. Please tell us when you book.' },
        ],
      },
      {
        heading: 'Skiing',
        items: [
          {
            q: 'How do we get to the ski resort?',
            a: 'We offer a shuttle to Naeba Ski Resort over the New Year, on weekends and holidays (also on weekdays for guests arriving by Shinkansen or local bus). On days when snow clearing cannot keep up, we ask guests who came by car to drive themselves.',
          },
          { q: 'Can we rent skis and wear?', a: 'Yes. Rental skis, snowboards and wear are available (charged, first come, first served).' },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book or ask questions by phone or email.',
    phoneLabel: 'Phone',
    phone: '+81-25-789-2638',
    hours: 'Email: staff@mikuniso.com',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['Gaze at the Naeba mountains,', 'savor fresh-cooked rice.'],
      concept: 'A family-run minshuku next to Naeba Ski Resort. We serve Uonuma Koshihikari rice, polished at the inn each day and cooked fresh, and help you enjoy Naeba in every season.',
      points: [
        { title: 'Rice polished each day', body: 'We buy Uonuma Koshihikari as brown rice from farmers and polish only what we need each day. Refills are free.' },
        { title: 'Dining room with a slope view', body: 'From the big windows you can see Naeba Ski Resort and Mt. Naeba.' },
        { title: 'A family inn in its 63rd year', body: 'Built by our late parents and carried on by the family.' },
      ],
    },
    b: {
      hero: 'An inn in Naeba',
      intro:
        'In Yuzawa, Niigata, next to Naeba Ski Resort, is a family-run minshuku. From the dining room windows you can see the slopes and Mt. Naeba. In the evening, Uonuma Koshihikari rice polished that day is served freshly cooked.',
      closing: 'Relax as if you had come home.',
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
