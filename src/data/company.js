export const company = {
  brand: 'TREXVOLA CARGO',
  legalName: 'TREXVOLA CARGO PRIVATE LIMITED',
  email: 'trexvolacargoprivatelimited@gmail.com',
  phoneDisplay: '+91 7733013514',
  phoneTel: '+917733013514',
  whatsappNumber: '917733013514',
  whatsappMessage: 'Hello, I would like to enquire about your freight forwarding services.',
  addressLines: [
    '4-3-537 & 538, Shop No.108, First Floor,',
    'Nakoda Complex, Hanuman Tekdi, Sultan Bazar,',
    'Hyderabad, Telangana - 500001, India.',
  ],
  addressFull:
    '4-3-537 & 538, Shop No.108, First Floor, Nakoda Complex, Hanuman Tekdi, Sultan Bazar, Hyderabad, Telangana - 500001, India.',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Nakoda Complex, Sultan Bazar, Hyderabad, Telangana 500001, India'),
  mapsEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('Sultan Bazar, Hyderabad, Telangana, India') +
    '&output=embed',
};

export const whatsappUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
  company.whatsappMessage,
)}`;
