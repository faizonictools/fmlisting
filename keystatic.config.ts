import { config, fields, collection, singleton } from '@keystatic/core';

const statusField = fields.select({
  label: 'Status',
  options: [
    { label: 'Approved (live)', value: 'approved' },
    { label: 'Pending review', value: 'pending' },
    { label: 'Denied', value: 'denied' },
  ],
  defaultValue: 'pending',
});

const gradientField = fields.select({
  label: 'Card color',
  options: [
    { label: 'Warm (cafe)', value: 'cafe' },
    { label: 'Green (studio)', value: 'studio' },
    { label: 'Blue-grey (home)', value: 'home' },
    { label: 'Mint (wellness)', value: 'wellness' },
  ],
  defaultValue: 'studio',
});

export default config({
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: 'faizonictools/fmlisting' }
    : { kind: 'local' },
  ui: {
    brand: { name: 'FMListing' },
    navigation: {
      Content: ['listings', 'posts', 'categories', 'countries', 'pages'],
      Site: ['homepage', 'settings'],
    },
  },
  collections: {
    listings: collection({
      label: 'Listings',
      slugField: 'name',
      path: 'src/content/listings/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Business name' } }),
        tagline: fields.text({ label: 'Tagline' }),
        category: fields.relationship({ label: 'Category', collection: 'categories' }),
        country: fields.relationship({ label: 'Country', collection: 'countries' }),
        city: fields.text({ label: 'City / area label', description: 'Shown on cards, e.g. "Portland, Oregon, USA"' }),
        address: fields.text({ label: 'Address' }),
        phone: fields.text({ label: 'Phone' }),
        website: fields.url({ label: 'Website' }),
        email: fields.text({ label: 'Business email' }),
        description: fields.text({ label: 'Description', multiline: true }),
        hours: fields.text({ label: 'Opening hours', multiline: true, description: 'One line per day range, e.g. "Monday – Friday|7:00 AM – 6:00 PM"' }),
        services: fields.array(fields.text({ label: 'Service' }), { label: 'Services / highlights', itemLabel: props => props.value }),
        socialLinks: fields.array(fields.url({ label: 'URL' }), { label: 'Social links', itemLabel: props => props.value }),
        status: statusField,
        claimed: fields.checkbox({ label: 'Claimed by owner', defaultValue: false }),
        verified: fields.checkbox({ label: 'Verified badge', defaultValue: false }),
        featured: fields.checkbox({ label: 'Featured on homepage', defaultValue: false }),
        example: fields.checkbox({ label: 'Example / sample profile', defaultValue: false }),
        gradient: gradientField,
        order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
      },
    }),
    posts: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        excerpt: fields.text({ label: 'Summary', multiline: true }),
        category: fields.relationship({ label: 'Category', collection: 'categories' }),
        tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Tags', itemLabel: props => props.value }),
        author: fields.text({ label: 'Author byline', defaultValue: 'FMListing Team' }),
        status: statusField,
        featured: fields.checkbox({ label: 'Featured on homepage', defaultValue: false }),
        example: fields.checkbox({ label: 'Example / sample article', defaultValue: false }),
        gradient: gradientField,
        content: fields.document({
          label: 'Article content',
          formatting: true,
          dividers: true,
          links: true,
        }),
      },
    }),
    categories: collection({
      label: 'Categories',
      slugField: 'name',
      path: 'src/content/categories/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Category name' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        icon: fields.text({ label: 'Icon key', description: 'food, home, health, beauty, digital, business, shopping, travel, automotive, education, realestate, construction' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Live', value: 'live' },
            { label: 'Hidden', value: 'hidden' },
          ],
          defaultValue: 'live',
        }),
        order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
      },
    }),
    countries: collection({
      label: 'Countries',
      slugField: 'name',
      path: 'src/content/countries/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Country name' } }),
        code: fields.text({ label: 'Country code', description: 'e.g. usa, uk, uae' }),
        flag: fields.text({ label: 'Flag emoji' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Live', value: 'live' },
            { label: 'Hidden', value: 'hidden' },
          ],
          defaultValue: 'live',
        }),
        order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
      },
    }),
    pages: collection({
      label: 'Pages',
      slugField: 'title',
      path: 'src/content/pages/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Page title' } }),
        content: fields.document({
          label: 'Page content',
          formatting: true,
          dividers: true,
          links: true,
        }),
      },
    }),
  },
  singletons: {
    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/homepage',
      format: { data: 'yaml' },
      schema: {
        heroHeadline: fields.text({ label: 'Hero headline' }),
        heroSubtext: fields.text({ label: 'Hero subtext', multiline: true }),
      },
    }),
    settings: singleton({
      label: 'Site settings',
      path: 'src/content/settings',
      format: { data: 'yaml' },
      schema: {
        siteName: fields.text({ label: 'Site name', defaultValue: 'fmlisting.online' }),
        tagline: fields.text({ label: 'Tagline' }),
        contactEmail: fields.text({ label: 'Contact email' }),
        footerText: fields.text({ label: 'Footer text', multiline: true }),
        freeModelNotice: fields.text({ label: 'Free model notice', multiline: true }),
      },
    }),
  },
});
