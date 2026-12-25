/* Metadata only. City scripts and optional shared kits load on first use. */
(function (global) {
  'use strict';

  const standard = ['map-config', 'sprites', 'backdrop', 'effects'];
  const split = ['map-config', 'sprites', 'backdrop-pass1', 'backdrop-pass2', 'backdrop-pass3', 'effects'];
  const street = ['engine/world-layout.js?v=1.0.0', 'engine/kits/street-kit.js?v=1.0.0'];
  const shader = ['engine/kits/shader-kit.js?v=1.0.0'];
  const actor = ['engine/kits/actor-kit.js?v=1.0.0'];
  const director = ['engine/kits/director-kit.js?v=1.0.1'];
  const particle = ['engine/kits/particle-kit.js?v=1.0.0'];

  const craft = ['engine/kits/craft-kit.js?v=1.0.0'];
  const quay = [...craft, 'engine/kits/quay-kit.js?v=1.0.0'];

  function city(id, name, country, title, files = standard, dependencies = [], version = '1.0.0') {
    const scripts = dependencies.concat(files.map(file => 'worlds/' + id + '/' + file + '.js?v=' + version));
    return { id, name, country, title, scripts };
  }

  global.PixelCity.registerManifest([
    city('venice', 'Venice', 'Italy', 'Rialto and the Grand Canal', standard, street),
    city('tokyo', 'Tokyo', 'Japan', 'Tokyo After Dark', standard, street, '1.1.0'),
    city('jaipur', 'Jaipur', 'India', 'Hawa Mahal and the Pink City', standard, street),
    city('goreme', 'Göreme', 'Türkiye', 'Cappadocia at Sunrise', standard, street),
    city('osaka', 'Osaka', 'Japan', 'Dotonbori at Night', standard, street),
    city('kilimanjaro', 'Kilimanjaro', 'Tanzania', 'Snow-Capped Kibo Massif, Golden Acacia Savanna & Watering Hole', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle], '2.0.0'),
    city('angkor-wat', 'Angkor Wat', 'Cambodia', 'Five-Lotus Temple, Naga Causeway, Lotus Moat & Banyan Ruins at Dawn', split, [...street, ...shader, ...actor, ...director, ...particle]),
    city('santorini', 'Santorini', 'Greece', 'Oia Blue Domes, Cycladic Windmill & Aegean Caldera Sunset', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle], '2.0.0'),
    city('petra', 'Petra', 'Jordan', 'The Siq Gorge & Al-Khazneh Rose-Red Treasury', split, [...street, ...shader, ...actor, ...director, ...particle]),
    city('mont-saint-michel', 'Mont-Saint-Michel', 'France', 'Twilight Tidal Abbey, Causeway & Salt Marshes', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle], '2.0.0'),
    city('machu-picchu', 'Machu Picchu', 'Peru', 'Lost Citadel of the Andes, Huayna Picchu & Cloud Sea', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle], '2.0.0'),
    city('rovaniemi', 'Rovaniemi', 'Finland', 'Santa Claus Village, Arctic Circle & Aurora Borealis', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle], '2.0.0'),
    city('zermatt', 'Zermatt', 'Switzerland', 'Matterhorn Alpenglow, Alpine Chalets, Gornergrat Train & Leaping Ibex', split, [...street, ...craft, ...shader, ...actor, ...director, ...particle], '2.0.0'),
    city('salzburg', 'Salzburg', 'Austria', 'Hohensalzburg Fortress, Baroque Domes, Salzach River & Mirabell Gardens', split, [...street, ...craft, ...shader], '2.0.0'),
    city('busan', 'Busan', 'Korea', 'Gwangan Bridge, Haeundae & Jagalchi Harbor'),
    city('seoul', 'Seoul', 'Korea', 'Namsan & Seoul Panorama', standard, [], '1.0.1'),
    city('napoli', 'Napoli', 'Italy', 'Mediterranean Racing Championship', standard, craft, '2.0.0'),
    city('bang-bao', 'Bang Bao', 'Thailand', 'Bang Bao Pier & Koh Chang Lagoon', split),
    city('preikestolen', 'Preikestolen', 'Norway', 'Pulpit Rock & Lysefjord (604m)', split, shader),
    city('niagara', 'Niagara Falls', 'Canada / USA', 'Horseshoe Falls, Goat Island & Table Rock Promenade', split, craft, '2.0.0'),
    city('mexico-city', 'Mexico City', 'Mexico', 'Bellas Artes, the Zocalo & the Valley of Mexico', standard, [...street, ...craft], '2.0.0'),
    city('ibiza', 'Ibiza', 'Spain', 'Dalt Vila & the Port of Ibiza', standard, [...street, ...quay], '2.0.0'),
    city('berlin', 'Berlin', 'Germany', 'Brandenburg Gate, Fernsehturm & the Spree', standard, [...street, ...quay], '2.0.0'),
    city('ho-chi-minh', 'Ho Chi Minh City', 'Vietnam', 'Saigon River, Landmark 81 & Ben Thanh Market', standard, [...street, ...quay], '2.0.0'),
    city('shanghai', 'Shanghai', 'China', 'The Bund, Oriental Pearl & Lujiazui Twilight', standard, [...street, ...quay], '2.0.0'),
    city('new-york', 'New York', 'USA', 'Manhattan Skyline, Brooklyn Bridge & Central Park', standard, [...street, ...quay], '2.0.0'),
    city('kyoto', 'Kyoto', 'Japan', 'Ninenzaka Steps, Yasaka Pagoda, Kiyomizu-dera & Fushimi Inari', standard, [...street, ...craft], '2.0.0'),
    city('sydney', 'Sydney', 'Australia', 'Mrs Macquarie Point, Sydney Opera House & Harbour Bridge', standard, [...street, ...craft], '2.0.0'),
    city('istanbul', 'Istanbul', 'Turkey', 'Galata Tower, Istiklal Tram, Grand Bazaar & the Golden Horn', standard, [...street, ...craft], '2.0.0'),
    city('rio', 'Rio de Janeiro', 'Brazil', 'Christ the Redeemer, Santa Teresa, Copacabana & Sugarloaf', standard, [...street, ...craft], '2.0.0'),
    city('paris', 'Paris', 'France', 'Eiffel Tower, Champs-Elysees, Champ de Mars & Notre-Dame', standard, [...street, ...craft], '2.1.0'),
    city('london', 'London', 'United Kingdom', 'Big Ben, Trafalgar Square, Red Buses & Tower Bridge', standard, [...street, ...craft], '2.0.0'),
    city('cairo', 'Cairo', 'Egypt', 'Great Pyramids of Giza, Sphinx & Khan el-Khalili Souk', standard, [...street, ...craft], '2.0.0'),
    city('singapore', 'Singapore', 'Singapore', 'Gardens by the Bay Supertrees, Marina Bay Sands & Merlion', standard, [...street, ...craft], '2.0.0')
  ]);
})(window);
