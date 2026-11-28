export interface TestimonialEntry {
  id: string;
  clientId: string;
  clientName: string;
  person: string;
  role: string;
  problemSolved: string;
  quote: string;
  logo: string;
  logoDark?: boolean;
  logoZoom?: boolean;
  domain: string;
  url: string;
}

export const TESTIMONIALS: TestimonialEntry[] = [
  {
    id: 'testimonial-dsalaw',
    clientId: 'dsalaw',
    clientName: 'DSALAW',
    person: 'Dennis Soeryanto',
    role: 'Business Owner',
    problemSolved: 'Clearer firm presence & faster client consultations',
    quote:
      'Before the website, prospective corporate clients often asked what areas we handled and weren’t sure how to reach the right person. Having everything laid out clearly in both English and Indonesian made our firm look much more established—and serious consultation inquiries come straight to us now without the usual back-and-forth.',
    logo: '/logos/dsalaw-fav.png',
    domain: 'dsalaw.id',
    url: 'https://dsalaw.id',
  },
  {
    id: 'testimonial-sunarloji',
    clientId: 'sunarloji',
    clientName: 'Sunarloji',
    person: 'Yudi',
    role: 'Business Owner',
    problemSolved: 'Easier mobile browsing & daily watch inventory updates',
    quote:
      'Watch buyers hesitate if an online store feels messy or hard to browse on a phone. Since launching the new store, customers can inspect every timepiece properly on mobile, and our team can update stock and prices every day in minutes without worrying about breaking the page.',
    logo: '/logos/sunarloji-og.jpg',
    logoDark: true,
    logoZoom: true,
    domain: 'sunarloji.com',
    url: 'https://sunarloji.com',
  },
  {
    id: 'testimonial-bksda',
    clientId: 'bksda',
    clientName: 'BKSDA Sumsel',
    person: 'Juju',
    role: 'BKSDA Staff',
    problemSolved: 'Moving conservation updates away from scattered files',
    quote:
      'Updating conservation notices and public information used to take too much back-and-forth across separate files and spreadsheets. Now everything lives in one organized place, so our staff can publish updates quickly and the public can actually find what they need.',
    logo: '/logos/bksda.png',
    domain: 'bksdasumsel.ksdae.kehutanan.go.id',
    url: 'https://bksdasumsel.ksdae.kehutanan.go.id/',
  },
  {
    id: 'testimonial-lintas',
    clientId: 'lintas',
    clientName: 'Lintas Prima Perkasa',
    person: 'Dennis',
    role: 'Legal Staff',
    problemSolved: 'Clear vessel credentials & smoother partner onboarding',
    quote:
      'In marine transportation, partners want to verify your fleet and company credentials before they even pick up the phone. Having our services and fleet info laid out properly online saves our team hours of sending documents back and forth during partner onboarding.',
    logo: '/logos/lintas-icon.png',
    domain: 'lintasprimaperkasa.id',
    url: 'https://lintasprimaperkasa.id',
  },
  {
    id: 'testimonial-deforsight',
    clientId: 'deforsight',
    clientName: 'Deforsight',
    person: 'Lukman Hakim',
    role: 'CEO',
    problemSolved: 'Making forest monitoring clear for field and partner teams',
    quote:
      'Our team already had strong environmental data, but partners outside the technical side found it hard to read and act on quickly. Turning those reports into a clear online dashboard meant everyone could check alerts and track forest changes in a few minutes.',
    logo: '/logos/deforsight.png',
    domain: 'deforsight.web.id',
    url: 'https://deforsight.web.id',
  },
  {
    id: 'testimonial-hydrosight',
    clientId: 'hydrosight',
    clientName: 'Hydrosight',
    person: 'Lukman Hakim',
    role: 'CEO',
    problemSolved: 'Turning water data into simple weekly reporting',
    quote:
      'We needed the same clarity for monitoring water resources that we had for forestry. Instead of spending hours every week compiling numbers into spreadsheets by hand, our team can pull up clear, organized reports whenever partners need them.',
    logo: '/logos/hydrosight-icon.png',
    domain: 'hydrosight.web.id',
    url: 'https://www.hydrosight.web.id/',
  },
  {
    id: 'testimonial-syrika',
    clientId: 'syrika',
    clientName: 'Syrika',
    person: 'Sumit',
    role: 'CEO',
    problemSolved: 'Explaining energy solutions clearly to enterprise partners',
    quote:
      'We needed a proper home online that explained what we do in energy clearly, without feeling generic or taking half a year to launch. The process stayed straightforward, and we ended up with a site we are genuinely comfortable sharing with corporate partners.',
    logo: '/logos/syrika.png',
    domain: 'syrika.com',
    url: 'https://syrika.com',
  },
  {
    id: 'testimonial-stylo',
    clientId: 'stylo',
    clientName: 'Stylo',
    person: 'Malik',
    role: 'COO',
    problemSolved: 'Connecting online orders, mobile shoppers, and 60-min riders',
    quote:
      'Promising 60-minute Try n’ Buy fashion delivery only works if your website, customer shopping app, and delivery riders stay in sync. Having everything connected in one system gave our operations team real control—from the moment a customer checks out to the rider arriving at their door.',
    logo: '/logos/stylo-mark.png',
    domain: 'stylo.co.id',
    url: 'https://stylo.co.id',
  },
];
