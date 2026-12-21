import type { Content } from './types'

/** English. Translated from ja.ts (do not add information that is not in Japanese). */
export const en: Content = {
  meta: {
    title: 'Naeba Mikuniso | A family-run guesthouse near Naeba Ski Resort (sample site)',
    description:
      'A sample website for Naeba Mikuniso, a family-run guesthouse (minshuku) near Naeba Ski Resort in Yuzawa, Niigata. Uonuma Koshihikari rice milled at the inn and a dining room overlooking the slopes.',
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
    faq: 'FAQ',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Dinner and breakfast are served in our dining room overlooking the slopes. Our rice is Uonuma Koshihikari, milled at the inn.' },
    rooms: { title: 'Rooms', lead: 'We have 10 rooms, all Japanese-style. Rooms on the slope side look out on Naeba Ski Resort.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'A dining room overlooking the slopes, ski facilities, a bath and a lobby.' },
    onsen: { title: 'Hot springs', lead: '' },
    sightseeing: { title: 'Explore', lead: 'Skiing in winter, Fuji Rock in summer, autumn leaves in fall. Here are places we often recommend in every season.' },
    guide: { title: 'Before booking', lead: 'To help you enjoy your stay, here are a few things we would like you to know before you book.' },
    access: { title: 'Getting here', lead: 'On Route 17, next to the Idemitsu gas station. From Echigo-Yuzawa Station, it is about 40–45 minutes by bus to Asakai-kami.' },
    faq: { title: 'FAQ', lead: 'Questions we are often asked. Please feel free to call us about anything else.' },
    story: { title: 'Concept', lead: 'The story of a family-run guesthouse in Naeba.' },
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
    title: ['An inn that feels', 'like coming home'],
    message: {
      heading: 'Our parents started this inn, and our family carries it on',
      body: [
        'Naeba Mikuniso is a family-run guesthouse (minshuku) near Naeba Ski Resort in Yuzawa, Niigata. We carry on the inn built by our late father and mother, and this winter is our 63rd season.',
        'At dinnertime you can see the night-skiing lights from the dining room windows. We mill just enough rice for each day at the inn and cook it fresh.',
        'We hope the inn feels like a second hometown where you can be at ease. Please relax and make yourself at home.',
      ],
      signature: '',
    },
    cards: {
      story: 'The story of a family-run guesthouse in Naeba.',
      cuisine: 'Our rice is Uonuma Koshihikari, milled at the inn each day.',
      rooms: '10 Japanese-style rooms, from 6 to 12 tatami mats.',
      facilities: 'The large windows of the dining room look out on Naeba Ski Resort and Mt. Naeba.',
      sightseeing: 'Skiing in winter, Fuji Rock in summer, autumn leaves from the Dragondola.',
      guide: 'Shared toilets and bath, no air conditioning in rooms and more. Things to know before you book.',
      access: 'About 40–45 minutes by bus from Echigo-Yuzawa Station to Asakai-kami, right by the stop.',
    },
    location: {
      heading: 'In Yuzawa, near Naeba Ski Resort',
      rows: [
        { label: 'From Yuzawa IC, Kan-etsu Expressway (by car)', value: 'About 30 min' },
        { label: 'From Echigo-Yuzawa Station (by bus to Asakai-kami)', value: 'About 40–45 min' },
        { label: 'To Naeba Ski Resort', value: 'Shuttle by the inn (New Year, weekends, long weekends)' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'An inn built by our father and mother',
        body: ['Naeba Mikuniso is a guesthouse built in Naeba by our late father and mother. Our family carries it on, and this winter (2026–2027) is our 63rd season.'],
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
        title: 'We have welcomed guests in every season',
        body: ['Skiing in winter, Fuji Rock in summer, and autumn leaves seen from the Dragondola. We have welcomed guests who come to enjoy every season in Naeba.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult (breakfast only, weekdays)',
    items: [
      {
        type: 'washitsu',
        name: '6-mat room',
        text: 'A Japanese-style room for one to four guests. Some of these rooms look out on a white, snowy landscape in winter.',
        size: '6 tatami mats',
        beds: 'Futon',
        capacity: '1–4 guests',
        view: '',
        facilities: ['Wi-Fi', 'TV (toilets and bath are shared)'],
      },
      {
        type: 'washitsu',
        name: '8-, 10- and 12-mat rooms',
        text: 'Larger Japanese-style rooms for families, groups, and school and club groups. The 8-mat room is a corner room, and the 12-mat room on the third floor is our largest. The 8-mat room sleeps 4–6, and the 10- and 12-mat rooms sleep 5–8.',
        size: '8, 10 or 12 tatami mats',
        beds: 'Futon',
        capacity: '4–8 guests',
        view: '',
        facilities: ['Wi-Fi', 'TV (toilets and bath are shared)'],
      },
    ],
    amenities: {
      heading: 'Amenities and facilities',
      items: [
        'Towel and bath towel (free to borrow)',
        'Toothbrush (free at the front desk)',
        'Yukata robe (for a fee)',
        'Separate toilets for men and women on each floor (all Western-style toilets have bidet seats)',
        'Fridge-freezer and microwave in the third-floor hallway',
        'Smoking areas (third floor and in front of the entrance)',
      ],
    },
  },
  cuisine: {
    promises: [
      'Our rice is first-grade, Special A Uonuma Koshihikari',
      'We buy it as brown rice directly from farmers and mill just enough for each day',
      'Second helpings of freshly cooked rice are free',
      'We also sell our rice at the inn',
    ],
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining room',
        time: '',
        text: 'Freshly cooked Uonuma Koshihikari, with free second helpings. On some days there is fish caught by the owner or crab from a Sea of Japan fish market. In winter you can see the night-skiing lights outside the window. For children, we can prepare a kids’ lunch plate on request.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'Breakfast, with freshly cooked Koshihikari, is also served in the dining room overlooking the slopes.',
      },
    ],
    menu: {
      heading: 'Drinks',
      note: 'There are no vending machines at the inn. Please do not bring your own drinks to meals.',
      items: ['Niigata sake (Hakkaisan Uonuma limited edition, Kakurei, local hot sake)', 'Draft beer', 'Wine by the glass'],
    },
    allergy: {
      heading: 'Allergies',
      text: 'We can prepare meals with allergies in mind. Please call us before you book.',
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
        text: 'Rental skis, snowboards and ski wear (for a fee, first come, first served), a drying room, a tune-up room (free wax) and sleds for children (free).',
      },
      {
        name: 'Bath',
        hours: '',
        text: 'A jet bath on the basement level (B1). When it is free on weekdays, you can reserve it as a private family bath at no charge. Please ask at the front desk.',
      },
      {
        name: 'Lobby and more',
        hours: '',
        text: 'The lobby has satellite TV, manga, and books on wild vegetables and mushrooms. There is also a massage chair (free) and a washing machine (free detergent; please ask the staff).',
      },
    ],
  },
  plans: {
    note: 'Prices are per adult per night on weekdays (tax included). With dinner and breakfast, the night before a holiday costs 2,750 yen more per person. Prices also differ over the New Year, during Fuji Rock and at other times. For children’s rates, see FAQ. Guests who book directly get a discount on Naeba Ski Resort lift tickets.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '44-1 Mikuni, Yuzawa-machi, Minamiuonuma-gun, Niigata 949-6212',
    map: 'Map',
    mapQuery: '新潟県南魚沼郡湯沢町三国44-1',
    routes: [
      {
        label: 'By car (from Tokyo)',
        value: 'About 30 km (40 minutes) from Tsukiyono IC on the Kan-etsu Expressway via Route 17. About 3 km after the Mikuni Tunnel, on the right side of Route 17, next to the Idemitsu gas station.',
      },
      { label: 'By car (from Niigata)', value: 'About 20 km (30 minutes) from Yuzawa IC on the Kan-etsu Expressway via Route 17.' },
      { label: 'By train and bus', value: 'From Echigo-Yuzawa Station (Joetsu Shinkansen), about 40–45 minutes by bus to Asakai-kami; the inn is right by the stop.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking beside the inn. In winter, please watch out for snow sliding off the roof.' },
    shuttle: {
      heading: 'Shuttle',
      text: 'Over the New Year, on weekends and long weekends, we drive guests to Naeba Ski Resort. Guests arriving by Shinkansen or local bus are also driven on weekdays. From this winter (2026–2027), the shuttle is a four-seat light car.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Naeba Ski Resort',
        distance: 'Right by the inn',
        text: 'You can see the slopes from our dining room. On New Year’s Eve there is a torchlight descent and winter fireworks. We drive guests there over the New Year, on weekends and long weekends. Guests who book directly get a lift ticket discount.',
      },
      {
        name: 'Dragondola',
        distance: 'From Naeba Ski Resort',
        text: 'The gondola between Naeba and Tashiro. Enjoy a ride through the air in summer and autumn; in autumn it passes through rowan trees and other autumn colors.',
      },
      {
        name: 'Mt. Naeba, Mt. Tairappyo and Mt. Mikuni',
        distance: 'Around the inn',
        text: 'Hiking, boardwalks through a marsh of white mizubasho flowers, and mountain stream fishing.',
      },
      { name: 'Yuzawa public baths', distance: 'Yuzawa town', text: 'Day-use hot spring baths run by Yuzawa town. You can visit several of them.' },
    ],
    course: {
      heading: 'Events in Naeba through the year',
      lead: 'The main events held around the inn.',
      steps: [
        { time: 'Spring', title: 'Wild mountain vegetables', text: '' },
        { time: 'Late July–early August', title: 'Fuji Rock Festival', text: '' },
        { time: 'August 14', title: 'Naeba Fireworks Festival', text: '' },
        { time: 'Mid-October–early November', title: 'Autumn leaves', text: 'Ride the Dragondola through the autumn colors.' },
        { time: 'December 31', title: 'Torchlight descent and winter fireworks', text: 'Winter fireworks are also held over the New Year and on weekends.' },
        { time: 'February', title: 'Music events in Naeba', text: 'We drive guests to the venue, and there is no curfew during the events.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 15:00 (from around 10:00 if your room is ready)' },
        { label: 'Check-out', value: 'By 10:00 (on quiet days such as weekdays, you may stay in your room until 12:00 at no charge)' },
        { label: 'Curfew', value: '23:00 (no curfew during music events)' },
        { label: 'Payment', value: 'Credit cards (VISA, JCB, American Express, Diners, DC, Rakuten Card) and QR code payment (AirPay)' },
        { label: 'Pets', value: 'Pets can stay with you. Please call us before you book' },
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
      note: 'This is the policy for bookings through Rakuten Travel. For bookings by phone or on this site, please check with the inn.',
    },
    before: [
      { title: 'Shared toilets and bath', text: 'Rooms have no toilet or bath. There are separate toilets for men and women on each floor, and the bath is on the basement level (B1).' },
      { title: 'No air conditioning in rooms', text: 'Rooms have heating only. In summer, the breeze from the windows keeps them cool.' },
      { title: 'Curfew at 23:00', text: 'There is no curfew during music events.' },
      { title: 'The shuttle may not run on heavy snow days', text: 'On days when snow clearing cannot keep up, we ask guests who came by car to drive to the ski resort themselves.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Stay and rates',
        items: [
          { q: 'What are the rates for children?', a: 'With dinner and breakfast, from 8,250 yen for junior high school students and from 6,600 yen for children up to the second grade of elementary school (weekdays, tax included).' },
          { q: 'Can I stay alone?', a: 'Yes. A single guest pays 550 yen extra (tax included).' },
          { q: 'Can I stay without meals?', a: 'On weekdays only, we accept room-only stays (from 7,700 yen per adult, tax included). Please call us.' },
          { q: 'Can we stay during Fuji Rock?', a: 'Yes. Many guests stay with us every year. Special rates apply during the festival.' },
          { q: 'Can we bring our pet?', a: 'Pets can stay with you. Please call us before you book.' },
        ],
      },
      {
        heading: 'Rooms and facilities',
        items: [
          { q: 'Is there parking?', a: 'Yes. There is free parking beside the inn.' },
          { q: 'Are towels and yukata provided?', a: 'Towels and bath towels are free to borrow. Toothbrushes are available at the front desk. Yukata robes are available for a fee.' },
          { q: 'Can we use the bath privately?', a: 'When it is free on weekdays, you can use it privately at no charge. Please ask at the front desk.' },
          { q: 'Is there a fridge or microwave?', a: 'There is a fridge-freezer and a microwave in the third-floor hallway.' },
        ],
      },
      {
        heading: 'Skiing',
        items: [
          {
            q: 'How do we get to the ski resort?',
            a: 'Over the New Year, on weekends and long weekends, we drive guests to Naeba Ski Resort. Guests arriving by Shinkansen or local bus are also driven on weekdays. The shuttle is a four-seat light car. On days when snow clearing cannot keep up, we ask guests who came by car to drive themselves.',
          },
          { q: 'Can we rent skis and ski wear?', a: 'Yes. Rental skis, snowboards and ski wear are available (for a fee, first come, first served).' },
          { q: 'Is there a lift ticket discount?', a: 'Guests who book directly with the inn get a discount on Naeba Ski Resort lift tickets.' },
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
      hero: ['Gaze at the Naeba mountains,', 'savor Koshihikari rice.'],
      concept: 'A family-run guesthouse (minshuku) near Naeba Ski Resort. We serve Uonuma Koshihikari rice, milled at the inn each day and cooked fresh.',
      points: [
        { title: 'Rice milled each day', body: 'We buy Uonuma Koshihikari as brown rice from farmers and mill only what we need each day. Refills are free.' },
        { title: 'A view of the slopes', body: 'From the big windows you can see Naeba Ski Resort and Mt. Naeba.' },
        { title: 'Our 63rd season', body: 'Built by our late parents and carried on by the family.' },
      ],
      roomsCatch: 'Stretch out on the tatami and rest.',
      info: [
        { label: 'Rooms', value: '10 (Japanese-style)' },
        { label: 'Check-in / out', value: '15:00 / 10:00' },
        { label: 'Curfew', value: '23:00' },
        { label: 'Meals', value: 'Dining room overlooking the slopes' },
        { label: 'Toilets and bath', value: 'Shared (no air conditioning in rooms)' },
        { label: 'Pets', value: 'Please call us' },
        { label: 'Parking', value: 'Free' },
      ],
    },
    b: {
      hero: 'An inn in Naeba',
      intro:
        'In Yuzawa, Niigata, near Naeba Ski Resort, is a family-run guesthouse (minshuku). From the dining room windows you can see the slopes and Mt. Naeba. At dinner, Uonuma Koshihikari rice milled that day is served freshly cooked.',
      closing: 'Relax as if you had come home.',
      closingTitle: 'A family guesthouse in Naeba',
      closingBody: [
        'Our parents built this inn, and our family has kept it going for 63 winters.',
        'Skiing in winter, Fuji Rock in summer, autumn leaves in fall: we welcome guests who visit Naeba in every season.',
        'Please relax as if you had come home.',
      ],
      articles: {
        plans: { title: 'A night in Naeba', text: 'See our plans and rates, and check availability for your dates.' },
        cuisine: { title: 'Freshly cooked Uonuma Koshihikari', text: 'Dinner and breakfast are served in our dining room overlooking the slopes. Our rice is milled at the inn each day.' },
        facilities: { title: 'A dining room with a view of the slopes', text: 'The large windows look out on Naeba Ski Resort and Mt. Naeba. We also have ski facilities, a bath and a lobby.' },
        sightseeing: { title: 'Naeba in every season', text: 'Skiing in winter, Fuji Rock in summer, and autumn leaves from the Dragondola. Guests who book directly get a discount on lift tickets.' },
      },
    },
  },
  news: {
    heading: 'Journal',
    lead: 'News and seasonal notes from the inn.',
    more: 'All journal entries',
    empty: 'No entries yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the journal.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly. Guests who book directly get a discount on Naeba Ski Resort lift tickets.',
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
    priceNote:
      'Children’s rates are not included in this total (the inn will adjust them when it contacts you). Prices differ over the New Year, during Fuji Rock and at other times; the inn will let you know the exact amount.',
    notes: [
      'Please pay at the inn. Credit cards (VISA, JCB, American Express, Diners, DC, Rakuten Card) and QR code payment (AirPay) are accepted.',
      'Over the New Year, on weekends and long weekends, we drive guests to Naeba Ski Resort (in a four-seat light car).',
      'Toilets and bath are shared, and rooms have no air conditioning.',
    ],
    toGuestInfo: 'Enter your details',
    pickDatesHint: 'Choose your check-in and check-out dates to continue.',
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
