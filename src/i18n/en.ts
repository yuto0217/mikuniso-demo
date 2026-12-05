import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Naeba Mikuniso | A Family-Run Minshuku Near Naeba Ski Resort (Sample Site)',
    description: 'A sample website for Naeba Mikuniso, a family-run minshuku near Naeba Ski Resort in Yuzawa, Niigata.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Naeba Mikuniso',
  area: 'NAEBA, NIIGATA',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Guide',
    news: 'News',
  },
  pages: {
    rooms: {
      title: 'Rooms',
      lead: 'All 10 rooms are Japanese-style tatami rooms. Rooms on the slope side look out over Naeba Ski Resort.',
    },
    cuisine: { title: 'Dining', lead: 'We serve Uonuma Koshihikari rice, milled at the inn each day for that day only.' },
    facilities: {
      title: 'Facilities',
      lead: 'Our dining room, ski facilities and bath, and the seasonal pleasures of Naeba.',
    },
    plans: {
      title: 'Plans',
      lead: 'Choose a plan and book it directly.',
    },
    access: {
      title: 'Access',
      lead: 'On Route 17, next to the Idemitsu gas station. From Echigo-Yuzawa Station, take the bus to "Asagai-kami"; the inn is right by the stop.',
    },
    sightseeing: { title: 'Sightseeing', lead: 'Right by Naeba Ski Resort. The gondola, mountain walks and events through the four seasons.' },
    guide: { title: 'Guide & FAQ', lead: 'Check-in and check-out, payment, cancellation, children’s rates and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['Near Naeba Ski Resort,', 'a family-run minshuku.'],
    lead: 'A minshuku on Route 17 in Naeba, Yuzawa, Niigata. In the winter of 2026–2027 we welcome our 63rd year.',
    introHeading: 'A hometown inn where you can feel at ease',
    cards: {
      rooms: '10 tatami rooms, from 6 to 12 mats',
      cuisine: 'Uonuma Koshihikari rice milled at the inn',
      facilities: 'Dining room, ski facilities, bath and the seasons',
      sightseeing: 'The gondola, mountain walks and Naeba events',
      access: 'By car and by train, and parking',
      guide: 'Check-in, payment and children’s rates',
    },
  },
  about: {
    concept: {
      body: [
        'Naeba Mikuniso is a family-run minshuku near Naeba Ski Resort.',
        'From the large windows of our dining room you can see the ski slopes: the night-skiing lights at dinnertime in winter, and winter fireworks over the New Year and on weekends.',
      ],
    },
    story: {
      heading: 'The story of Mikuniso',
      lead: 'Near Naeba Ski Resort, we welcome our 63rd year in the winter of 2026–2027. Here is our story so far, and what lies ahead.',
      episodes: [
        {
          kind: 'origin',
          label: 'How it began',
          title: 'Carrying on the inn our parents built',
          body: [
            'Naeba Mikuniso was built by our late father and mother. Our family now carries it on, and we have welcomed many guests, skiers above all.',
          ],
        },
        {
          kind: 'craft',
          label: 'What we care about',
          title: 'Koshihikari rice, polished fresh each day',
          body: [
            'We buy Uonuma Koshihikari as brown rice directly from farmers and polish only what we need each day with our own rice mill. Refills of freshly cooked rice are free.',
          ],
        },
        {
          kind: 'land',
          label: 'This place',
          title: 'Through Naeba’s seasons',
          body: [
            'Skiing and winter fireworks in winter, the Fuji Rock Festival in summer, and autumn leaves from the Dragondola. We welcome our guests through each of Naeba’s seasons.',
          ],
        },
        {
          kind: 'future',
          label: 'Looking ahead',
          title: 'A home away from home',
          body: [
            'We hope to be like a second hometown you want to come back to each time you visit Naeba. We hope to welcome you warmly, so that you will want to stay with us again.',
          ],
        },
      ],
    },
    local: {
      heading: 'About Naeba',
      lead: 'A mountain area of Yuzawa, near the border of Niigata and Gunma. Skiing in winter, Fuji Rock in summer and autumn leaves in fall.',
      items: [
        {
          title: 'Naeba Ski Resort',
          text: 'You can see the slopes from our dining room. Winter fireworks light up the sky over the New Year and on weekends.',
        },
        { title: 'Fuji Rock', text: 'A music festival held at Naeba Ski Resort every year from late July to early August.' },
        { title: 'Dragondola', text: 'The gondola between Naeba and Tashiro. In autumn, enjoy a ride through the autumn leaves.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: '6-mat room',
        text: 'A tatami room suited to small groups.',
        size: '6 tatami mats',
        beds: 'Futon',
        capacity: '1–4 guests',
        view: '',
        facilities: ['Wi-Fi', 'TV', 'Shared toilets and bath'],
      },
      {
        type: 'washitsu',
        name: '8-, 10- and 12-mat rooms',
        text: 'Larger tatami rooms for families, groups and training camps. The 8-mat room is a corner room, and the 12-mat room on the 3rd floor is our largest.',
        size: '8, 10 or 12 tatami mats',
        beds: 'Futon',
        capacity: '8 mats: 4–6 guests; 10 and 12 mats: 5–8 guests',
        view: '',
        facilities: ['Wi-Fi', 'TV', 'Shared toilets and bath'],
      },
    ],
    amenities: {
      heading: 'Amenities & shared facilities',
      items: [
        'Towels and bath towels (free to borrow)',
        'Toothbrushes (free, at the front desk)',
        'Yukata robes (for a fee)',
        'Separate toilets for men and women on each floor',
        'Fridge-freezer and microwave in the 3rd-floor hallway',
        'Smoking areas (3rd floor and by the entrance)',
      ],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining room',
        time: '',
        text: 'Second helpings of Uonuma Koshihikari rice are welcome. When the timing is right, we may serve fish caught by the owner, or crab from a fish market on the Sea of Japan.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'Breakfast is also served in our dining room with a view of the slopes.',
      },
    ],
    menu: {
      heading: 'Uonuma Koshihikari rice',
      note: 'Rice is also on sale at the inn.',
      items: [
        'We buy top-grade (Special A) Uonuma Koshihikari as brown rice directly from farmers',
        'We mill only the rice we serve that day, with our own rice mill',
        'On request, we prepare a children’s plate for younger guests',
      ],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us before booking about food allergies.',
    },
  },
  facilities: {
    items: [
      {
        name: 'Dining room',
        hours: '',
        text: 'A dining room with large windows looking out on Naeba Ski Resort and Mt. Naeba. In winter you can see the night-skiing lights at dinnertime, and winter fireworks over the New Year and on weekends.',
      },
      {
        name: 'Ski & snowboard facilities',
        hours: '',
        text: 'Ski, snowboard and wear rentals (for a fee, first come, first served), a drying room, a tune-up room (free wax) and sleds for children (free).',
      },
      {
        name: 'Bath',
        hours: '',
        text: 'A bath with a jet bath on the basement floor. On weekdays, when it is free, you can use it privately as a family bath at no charge. Please ask at the front desk.',
      },
      {
        name: 'Lobby & more',
        hours: '',
        text: 'The lobby has a BS TV, manga, and books on wild vegetables and mushrooms. A massage chair (free) and a washing machine (free detergent; please ask our staff) are also available.',
      },
    ],
    activities: {
      heading: 'Seasonal pleasures',
      items: [
        {
          name: 'Skiing & snowboarding',
          text: 'We offer rides to Naeba Ski Resort (New Year, weekends and holidays). Guests who book directly with us also get a discount on lift tickets.',
          note: 'Winter',
        },
        {
          name: 'Fuji Rock',
          text: 'Held at Naeba Ski Resort every year from late July to early August. Special rates apply during the festival.',
          note: 'Summer',
        },
        {
          name: 'Autumn leaves',
          text: 'Ride the Dragondola through rowan trees and other autumn colors.',
          note: 'Autumn',
        },
      ],
    },
  },
  plans: {
    note: 'Prices are weekday rates per adult per night (tax included). Rates differ on days before holidays, over the New Year and during Fuji Rock. For children’s rates, see the Guide page.',
    perPerson: 'Per adult',
    empty: 'There are no plans available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '44-1 Mikuni, Yuzawa-machi, Minamiuonuma-gun, Niigata 949-6212',
    map: 'Map',
    mapQuery: '新潟県南魚沼郡湯沢町三国44-1',
    routes: [
      { label: 'By car (from Yuzawa)', value: 'About 20 km (30 minutes) on Route 17 from Yuzawa IC on the Kan-etsu Expressway.' },
      {
        label: 'By car (from Tokyo)',
        value: 'About 30 km (40 minutes) on Route 17 from Tsukiyono IC on the Kan-etsu Expressway. About 3 km past the Mikuni Tunnel, on the right side of Route 17, next to the Idemitsu gas station.',
      },
      { label: 'By train & bus', value: 'From Echigo-Yuzawa Station on the Joetsu Shinkansen, about 40–45 minutes by bus to "Asagai-kami". The inn is right by the stop.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking is available beside the inn.' },
    shuttle: {
      heading: 'Shuttle',
      text: 'We offer rides to Naeba Ski Resort (New Year, weekends and holidays; also on weekdays for guests coming by Shinkansen or bus). Please contact us for details.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Naeba Ski Resort',
        distance: 'Near the inn',
        text: 'You can see the slopes from our dining room. On New Year’s Eve there is a torchlight descent and winter fireworks.',
      },
      {
        name: 'Dragondola',
        distance: 'From Naeba Ski Resort',
        text: 'The gondola between Naeba and Tashiro, for a ride in the sky in summer and autumn.',
      },
      {
        name: 'Mt. Naeba, Mt. Tairappyo, Mt. Mikuni',
        distance: 'Around the inn',
        text: 'Enjoy hiking, boardwalks through skunk cabbage, and mountain-stream fishing.',
      },
      {
        name: 'Yuzawa public hot springs',
        distance: 'Yuzawa',
        text: 'Day-use hot springs run by the town of Yuzawa.',
      },
    ],
    course: {
      heading: 'A year of events in Naeba',
      lead: 'Main events held around the inn.',
      steps: [
        { time: 'Late July – early August', title: 'Fuji Rock Festival', text: '' },
        { time: 'August 14', title: 'Naeba Fireworks Festival', text: '' },
        { time: 'Mid-October – early November', title: 'Autumn leaves', text: 'A Dragondola ride through the autumn leaves' },
        { time: 'December 31', title: 'Torchlight descent & winter fireworks', text: '' },
        { time: 'February', title: 'Music events', text: 'We offer rides to the venue. Please contact us for details.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Guide',
      items: [
        { label: 'Check-in', value: 'From 15:00 (earlier check-in is possible when the room is free)' },
        { label: 'Check-out', value: 'By 10:00 (until 12:00 on quiet days; 10:00 over the New Year and on weekends)' },
        { label: 'Curfew', value: '23:00 (except during events)' },
        {
          label: 'Payment',
          value: 'Credit cards (VISA, JCB, American Express, Diners, DC, Rakuten) and QR code payment (AirPay)',
        },
        { label: 'Pets', value: 'Pets are welcome. Please let us know when you book' },
        { label: 'Day-use bath', value: 'Late December – late March and during Fuji Rock: 1,000 yen per person (800 yen after check-out)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'After booking', value: '5% of the room charge' },
        { label: 'From 14 days before', value: '30% of the room charge' },
        { label: 'From 7 days before', value: '50% of the room charge' },
        { label: 'From 3 days before', value: '70% of the room charge' },
        { label: 'The day before', value: '80% of the room charge' },
        { label: 'On the day / no-show', value: '100% of the room charge' },
      ],
      note: 'This is the policy for bookings through Rakuten Travel. For direct bookings, please contact us.',
    },
    faq: {
      heading: 'FAQ',
      items: [
        {
          q: 'What are the rates for children?',
          a: 'With dinner and breakfast: junior high school students from 7,500 yen, and young children (up to 2nd grade of elementary school) from 6,000 yen (weekday rates, tax not included).',
        },
        {
          q: 'Can I stay on my own?',
          a: 'Yes. For a single guest, the rate is 500 yen higher.',
        },
        {
          q: 'Can I stay without meals?',
          a: 'On weekdays only, we offer room-only stays (from 7,000 yen per adult, tax not included). Please contact us.',
        },
        {
          q: 'Do the rooms have air conditioning?',
          a: 'The rooms have heating only, with no air conditioning. In summer, the breeze through the windows keeps them cool.',
        },
        {
          q: 'How do I get to the ski resort?',
          a: 'Over the New Year, on weekends and on holidays we offer rides to Naeba Ski Resort (also on weekdays for guests coming by Shinkansen or bus). When snow clearing is not finished in time, guests who came by car are asked to drive themselves.',
        },
      ],
    },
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
  news: {
    heading: 'News',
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
      messagePlaceholder: 'e.g. Two children (one junior high school, one preschool).',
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
