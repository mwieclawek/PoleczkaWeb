import { defineField, defineType } from 'sanity'

export const heroType = defineType({
  name: 'hero',
  title: 'Sekcja "Hero" (Główny baner na górze strony)',
  type: 'document',
  fieldsets: [
    {
      name: 'legacyHeadline',
      title: 'Starsze pola nagłówka (kompatybilność wsteczna)',
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: 'tagline',
      title: 'Mały napis nad tytułem (Tagline)',
      type: 'string',
      initialValue: 'Wrocław · ul. Jaracza 77B',
    }),
    defineField({
      name: 'editorialHeadline',
      title: 'Nagłówek główny H1 (np. Kuchnia polska bez zadęcia)',
      description:
        'Główny tytuł w nowym układzie edytorskim. Jeśli pusty, używany jest domyślny nagłówek lub starsze pola poniżej.',
      type: 'string',
      initialValue: 'Kuchnia polska bez zadęcia',
    }),
    defineField({
      name: 'subtitle',
      title: 'Krótki opis pod nagłówkiem',
      type: 'text',
      rows: 3,
      initialValue:
        'Chcemy, żebyście czuli się u nas swobodnie, zupełnie jak u starych znajomych. Rozgośćcie się!',
    }),
    defineField({
      name: 'ctaSecondaryText',
      title: 'Tekst głównego przycisku rezerwacji (otwiera modal)',
      type: 'string',
      initialValue: 'Zarezerwuj stolik',
    }),
    defineField({
      name: 'ctaSecondaryHref',
      title: 'Link rezerwacji (fallback)',
      type: 'string',
      initialValue: '#contact',
    }),
    defineField({
      name: 'ctaPrimaryText',
      title: 'Tekst przycisku menu (np. Zobacz menu)',
      type: 'string',
      initialValue: 'Zobacz menu',
    }),
    defineField({
      name: 'ctaPrimaryHref',
      title: 'Link przycisku menu',
      type: 'string',
      initialValue: '#menu',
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
      title: 'Cena dania ze zdjęcia w Hero (opcjonalna, w zł)',
      type: 'number',
    }),
    defineField({
      name: 'titleLine1',
      title: 'Tytuł - Pierwsza linijka (starszy układ)',
      type: 'string',
      fieldset: 'legacyHeadline',
      initialValue: 'Bistro Poleczka',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Tytuł - Druga linijka (starszy układ)',
      type: 'string',
      fieldset: 'legacyHeadline',
      initialValue: 'Kuchnia Polska',
    }),
    defineField({
      name: 'titleLine3',
      title: 'Tytuł - Trzecia linijka (starszy układ)',
      type: 'string',
      fieldset: 'legacyHeadline',
      initialValue: '  ',
    }),
  ],
})
