import { defineArrayMember, defineField, defineType } from 'sanity'

export const contactType = defineType({
  name: 'contact',
  title: 'Sekcja "Kontakt" i Godziny Otwarcia',
  type: 'document',
  fields: [
    defineField({
      name: 'tagline',
      title: 'Mały napis nad tytułem',
      type: 'string',
      initialValue: 'Kontakt',
    }),
    defineField({
      name: 'title',
      title: 'Nagłówek sekcji',
      type: 'string',
      initialValue: 'Odwiedź nas',
    }),
    defineField({
      name: 'subtitle',
      title: 'Opis pod tytułem',
      type: 'text',
      rows: 2,
      initialValue:
        'Znajdziesz nas w samym sercu Wrocławia. Zarezerwuj stolik telefonicznie lub mailowo.',
    }),
    defineField({
      name: 'addressLabel',
      title: 'Adres - etykieta i wartość',
      type: 'string',
      initialValue: 'ul. Stefana Jaracza 77B\n50-305 Wrocław',
    }),
    defineField({
      name: 'locationNote',
      title: 'Opis lokalizacji / okolicy pod adresem (opcjonalny)',
      type: 'string',
      initialValue:
        'Ołbin / Śródmieście, okolice Mostów Warszawskich i Parku Stanisława Tołpy.',
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Link do Google Maps',
      type: 'string',
      initialValue:
        'https://maps.google.com/?q=ul.+Stefana+Jaracza+77B,+50-305+Wrocław',
    }),
    defineField({
      name: 'phone',
      title: 'Numer telefonu',
      type: 'string',
      initialValue: '+48 71 880 87 08',
    }),
    defineField({
      name: 'phoneClean',
      title: 'Numer telefonu do linku (np. +48718808708 bez spacji)',
      type: 'string',
      initialValue: '+48718808708',
    }),
    defineField({
      name: 'email',
      title: 'Adres e-mail',
      type: 'string',
      initialValue: 'kontakt@bistropoleczka.pl',
    }),
    defineField({
      name: 'openingHours',
      title: 'Godziny otwarcia',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          title: 'Dni i godziny',
          fields: [
            defineField({
              name: 'days',
              title: 'Dni (np. Poniedziałek lub Wtorek - Czwartek)',
              type: 'string',
            }),
            defineField({
              name: 'hours',
              title: 'Godziny (np. Nieczynne lub 12:00 - 20:00)',
              type: 'string',
            }),
          ],
        }),
      ],
      initialValue: [
        { days: 'Poniedziałek', hours: 'Nieczynne' },
        { days: 'Wtorek - Czwartek', hours: '12:00 - 20:00' },
        { days: 'Piątek - Sobota', hours: '12:00 - 21:00' },
        { days: 'Niedziela', hours: '12:00 - 20:00' },
      ],
    }),
    defineField({
      name: 'footerNote',
      title: 'Uwaga pod godzinami otwarcia',
      type: 'text',
      rows: 2,
      initialValue:
        'W święta oraz dni szczególne godziny mogą ulec zmianie. Sprawdź nasze social media lub zadzwoń, by potwierdzić.',
    }),
  ],
})
