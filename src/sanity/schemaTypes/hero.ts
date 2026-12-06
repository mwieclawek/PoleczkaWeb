import { defineField, defineType } from 'sanity'

export const heroType = defineType({
  name: 'hero',
  title: 'Sekcja "Hero" (Główny baner na górze strony)',
  type: 'document',
  fields: [
    defineField({
      name: 'tagline',
      title: 'Mały napis nad tytułem (Tagline)',
      type: 'string',
      initialValue: 'Wrocław · ul. Jaracza 77B',
    }),
    defineField({
      name: 'titleLine1',
      title: 'Tytuł - Pierwsza linijka (Kolor akcentowy rurowy/różowy)',
      type: 'string',
      initialValue: 'Bistro Poleczka',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Tytuł - Druga linijka (Kolor burgundowy)',
      type: 'string',
      initialValue: 'Kuchnia Polska',
    }),
    defineField({
      name: 'titleLine3',
      title: 'Tytuł - Trzecia linijka (Kolor burgundowy)',
      type: 'string',
      initialValue: '  ',
    }),
    defineField({
      name: 'subtitle',
      title: 'Podtytuł pod nagłówkiem',
      type: 'text',
      rows: 3,
      initialValue:
        'Chcemy, żebyście czuli się u nas swobodnie, zupełnie jak u starych znajomych. Rozgośćcie się! ',
    }),
    defineField({
      name: 'ctaPrimaryText',
      title: 'Tekst głównego przycisku (np. Zobacz menu)',
      type: 'string',
      initialValue: 'Zobacz menu',
    }),
    defineField({
      name: 'ctaPrimaryHref',
      title: 'Link głównego przycisku',
      type: 'string',
      initialValue: '#menu',
    }),
    defineField({
      name: 'ctaSecondaryText',
      title: 'Tekst drugiego przycisku (np. Zarezerwuj stolik)',
      type: 'string',
      initialValue: 'Zarezerwuj stolik',
    }),
    defineField({
      name: 'ctaSecondaryHref',
      title: 'Link drugiego przycisku',
      type: 'string',
      initialValue: '#contact',
    }),
    defineField({
      name: 'editorialHeadline',
      title: 'Nagłówek główny (opcjonalny, np. Kuchnia polska bez zadęcia)',
      type: 'string',
    }),
    defineField({
      name: 'heroImage',
      title: 'Zdjęcie główne w sekcji Hero (opcjonalne)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroImageCaption',
      title: 'Podpis pod zdjęciem w Hero (opcjonalny)',
      type: 'string',
    }),
    defineField({
      name: 'heroImagePrice',
      title: 'Cena dania ze zdjęcia w Hero (opcjonalna)',
      type: 'number',
    }),
  ],
})
