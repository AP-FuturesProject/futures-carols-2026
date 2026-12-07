/* The Christmas service list, shared by index.html and christmas.html.
   Edit it here once and both pages change.

   Deliberately NOT under assets/: netlify.toml tells browsers to keep /assets/* for a week,
   and a late change to a service time must not sit stale in a returning visitor's cache.
   At the root it revalidates on every visit instead.

   Each campus runs ONE service, either Christmas Eve or Christmas Day - never both.
   service = 'eve' or 'day' with the time. Leave both off and the card shows a TBA pill,
   because until a campus reports a time we do not know which of the two days it is running.
   maps = what Google Maps searches for. Swap in a full street address if a campus is hard to find.
   Add a campus's Instagram link as instagram: 'https://www.instagram.com/handle/'. A campus
   with no link shows no icon.
   Cards render in the order below, so the Christmas Eve campuses are listed first. If a campus
   switches to an Eve service, move it up here too. */
window.CHRISTMAS = {
  services: {
    eve: { cls: 'svc-eve', date: 'Thu 24 Dec', spoken: 'Christmas Eve, Thursday 24 December, ' },
    day: { cls: 'svc-day', date: 'Fri 25 Dec', spoken: 'Christmas Day, Friday 25 December, ' }
  },
  campuses: [
    { name: 'Mount Barker', service: 'eve', time: '7:00pm', maps: 'Futures Church Mount Barker SA' },
    { name: 'Copper Coast', service: 'eve', time: '6:00pm', maps: 'Futures Church Kadina SA' },
    { name: 'Paradise', service: 'day', time: '9:00am', maps: 'Futures Church, 57 Darley Road, Paradise SA' },
    { name: 'Adelaide City', service: 'day', time: '9:00am', maps: 'Futures Church, 113 Currie Street, Adelaide SA' },
    { name: 'Salisbury', service: 'day', time: '9:00am', maps: 'Futures Church Salisbury SA' },
    { name: 'Clare Valley', service: 'day', time: '9:00am', maps: 'Futures Church, Stradbrooke Road, Stanley Flat SA 5453' },
    { name: 'Victor Harbor', service: 'day', time: '9:00am', maps: 'Futures Church Victor Harbor SA' },
    { name: 'South (Old Reynella)', service: 'day', time: '9:00am', maps: 'Futures Church Old Reynella SA' }
  ]
};
