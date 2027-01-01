import {defineType, defineField} from 'sanity'
import {UserIcon} from '@sanity/icons'

export default defineType({
  name: 'resident',
  title: 'Resident',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isCurrent',
      title: 'Current resident?',
      description: 'Shows this resident in the marquee and on the residency page.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'intro',
      title: 'Line above the question',
      type: 'stringInputWithLanguageOptions',
    }),
    defineField({
      name: 'question',
      title: 'Question',
      type: 'stringInputWithLanguageOptions',
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'blockContentInputWithLanguageOptions',
    }),
    defineField({
      name: 'formQuestions',
      title: 'Form questions',
      description: 'The questions this resident adds to the form, shown under the text.',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'stringInputWithLanguageOptions',
            }),
            defineField({
              name: 'options',
              title: 'Answers',
              type: 'array',
              of: [{type: 'stringInputWithLanguageOptions'}],
            }),
          ],
          preview: {select: {title: 'question.EN'}},
        },
      ],
    }),
    defineField({
      name: 'images',
      title: 'Images',
      description: 'Up to 6. Shown as squares; use the crop tool to choose what stays visible.',
      type: 'array',
      validation: (rule) => rule.max(6),
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            }),
          ],
        },
      ],
    }),
  ],
})
