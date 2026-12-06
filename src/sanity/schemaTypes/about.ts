import { defineArrayMember, defineField, defineType } from 'sanity'

export const aboutType = defineType({
  name: 'about',
  title: 'Sekcja "O nas" (About)',
  type: 'document',
  fieldsets: [
    {
      name: 'legacyPrinciples',
      title: 'Starsze pole: Filary (zachowane dla kompatybilności)',
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: 'subtitle',
      title: 'Podtytuł nad nagłówkiem',
      type: 'string',
      initialValue: 'O nas',
    }),
    defineField({
      name: 'editorialHeading',
      title: 'Nagłówek sekcji w nowym UI (opcjonalny, domyślnie: Rozgośćcie się!)',
      description:
        'Pozostaw puste, aby wyświetlić "Rozgośćcie się!" (lub wpisz własny nagłówek).',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Nagłówek sekcji (starszy / fallback)',
      type: 'string',
      initialValue: 'O nas',
    }),
    defineField({
      name: 'history',
      title: 'Treść historii bistro (akapity)',
      type: 'array',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
      initialValue: [
        'Bistro Poleczka to miejsce, które powstało z miłości do jedzenia i chęci dzielenia się nim z innymi. Tworzone przez trójkę przyjaciół, jest realizacją naszego wieloletniego marzenia o własnym miejscu, w którym będziemy mogli Was gościć.',
        'Sercem Bistro Poleczka jest autorskie ujęcie tradycyjnej kuchni polskiej, bazujące na lokalnych i sezonowych produktach. Zamiast sztywnych ram czy nowoczesnych haseł typu fusion, serwujemy własne spojrzenie na wyjątkowe kompozycje smakowe oraz świeże odsłony polskich klasyków.',
        'W środku czeka na Was luźna i niezwykle przyjazna atmosfera - dbamy o to, aby każdy z naszych gości czuł się u nas w pełni komfortowo i jak u siebie. Zapraszamy!',
      ],
    }),
    defineField({
      name: 'venueHighlights',
      title: 'Atuty lokalu (prawa kolumna w sekcji "Rozgośćcie się!")',
      description:
        'Opcjonalna lista do 4 atutów. Jeśli pusta, strona wyświetla domyślną listę (ogródek, imprezy, wege, dostępność).',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'venueHighlight',
          fields: [
            defineField({
              name: 'icon',
              title: 'Ikona',
              type: 'string',
              options: {
                list: [
                  { title: 'Ogródek (drzewa)', value: 'trees' },
                  { title: 'Imprezy / spotkania (osoby)', value: 'users' },
                  { title: 'Opcje roślinne (liść)', value: 'leaf' },
                  { title: 'Dostępność (wózek)', value: 'accessibility' },
                  { title: 'Kuchnia (sztućce)', value: 'utensils' },
                ],
              },
              initialValue: 'utensils',
            }),
            defineField({ name: 'title', title: 'Tytuł atutu', type: 'string' }),
            defineField({
              name: 'description',
              title: 'Krótki opis',
              type: 'text',
              rows: 2,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'interiorImage',
      title: 'Zdjęcie zespołu / lokalu (opcjonalne)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'interiorCaption',
      title: 'Podpis pod zdjęciem zespołu / lokalu (opcjonalny)',
      type: 'string',
    }),
    defineField({
      name: 'principles',
      title: 'Nasze filary / Zasady (kafelki pod historią)',
      type: 'array',
      fieldset: 'legacyPrinciples',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'principle',
          fields: [
            defineField({ name: 'title', title: 'Tytuł filaru', type: 'string' }),
            defineField({ name: 'text', title: 'Opis filaru', type: 'text', rows: 3 }),
          ],
        }),
      ],
    }),
  ],
})
