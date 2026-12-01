
/**
 * NOVAFEST — Contact Configuration
 *
 * Replace null values with verified official festival
 * contact details before publishing the website.
 */

export const contactInfo = {
  festivalName: 'NOVAFEST',

  email: null,

  phone: null,

  venue: {
    name: null,
    address: null,
    mapsUrl: null,
  },

  socialMedia: {
    instagram: null,
    facebook: null,
    linkedin: null,
  },
}

/**
 * Communication channels displayed in the Contact section.
 */

export const contactChannels = [
  {
    id: 'email',
    title: 'Email us',
    description: 'General enquiries',
    icon: 'mail',
    value: contactInfo.email,
    href: contactInfo.email
      ? `mailto:${contactInfo.email}`
      : null,
    placeholder: 'Email details coming soon',
    external: false,
  },

  {
    id: 'phone',
    title: 'Call us',
    description: 'Festival coordinators',
    icon: 'phone',
    value: contactInfo.phone,
    href: contactInfo.phone
      ? `tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`
      : null,
    placeholder: 'Contact number coming soon',
    external: false,
  },

  {
    id: 'location',
    title: 'Find us',
    description: 'Festival venue',
    icon: 'map-pin',
    value: contactInfo.venue.name,
    href: contactInfo.venue.mapsUrl,
    placeholder: 'Venue details coming soon',
    external: true,
  },

  {
    id: 'social',
    title: 'Follow us',
    description: 'Festival updates',
    icon: 'share-2',
    value: contactInfo.socialMedia.instagram
      ? 'Instagram'
      : null,
    href: contactInfo.socialMedia.instagram,
    placeholder: 'Social links coming soon',
    external: true,
  },
]

/**
 * Available enquiry categories.
 */

export const enquiryTypes = [
  {
    value: 'general',
    label: 'General enquiry',
  },
  {
    value: 'registration',
    label: 'Registration assistance',
  },
  {
    value: 'events',
    label: 'Event information',
  },
  {
    value: 'team',
    label: 'Team participation',
  },
  {
    value: 'payment',
    label: 'Fees and payments',
  },
  {
    value: 'technical',
    label: 'Technical support',
  },
  {
    value: 'sponsorship',
    label: 'Sponsorship and collaboration',
  },
  {
    value: 'other',
    label: 'Other',
  },
]

/**
 * Default contact form values.
 */

export const initialContactForm = {
  name: '',
  email: '',
  enquiryType: '',
  message: '',
}

/**
 * Contact form validation limits.
 */

export const contactFormLimits = {
  name: {
    min: 2,
    max: 80,
  },

  email: {
    max: 254,
  },

  message: {
    min: 10,
    max: 1000,
  },
}

/**
 * Backend integration configuration.
 *
 * Submission remains disabled until the Express API
 * has been implemented and verified.
 */

export const contactSubmission = {
  enabled: true,
  endpoint: `${(
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api'
  ).replace(/\/+$/, '')}/contact`,
}
