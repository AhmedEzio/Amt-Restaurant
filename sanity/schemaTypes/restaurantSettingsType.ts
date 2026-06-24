import { defineField, defineType } from 'sanity'

export const restaurantSettingsType = defineType({
  name: 'restaurantSettings',
  title: 'Restaurant Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'restaurantName',
      title: 'Restaurant Name',
      type: 'string',
      description: 'The name of the restaurant',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      description: 'The physical address of the restaurant (can be multiple lines)',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      description: 'The contact phone number',
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      description: 'The contact email address',
    }),
    defineField({
      name: 'openingHours',
      title: 'Opening Hours',
      type: 'array',
      description: 'List of opening hours for different days',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'days',
              title: 'Days',
              type: 'string',
              description: 'e.g., "Monday - Thursday" or "Sunday"',
            },
            {
              name: 'hours',
              title: 'Hours',
              type: 'string',
              description: 'e.g., "5:00 PM - 10:00 PM" or "Closed"',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'googleMapsEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url',
      description: 'The "src" URL from a Google Maps embed iframe code',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook URL',
      type: 'url',
    }),
    defineField({
      name: 'twitterUrl',
      title: 'Twitter URL',
      type: 'url',
    }),
  ],
})
