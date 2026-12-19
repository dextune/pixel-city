/* Metadata only. City scripts and optional shared kits load on first use. */
(function (global) {
  'use strict';

  const standard = ['map-config', 'sprites', 'backdrop', 'effects'];
  const split = ['map-config', 'sprites', 'backdrop-pass1', 'backdrop-pass2', 'backdrop-pass3', 'effects'];
  const street = ['engine/world-layout.js?v=1.0.0', 'engine/kits/street-kit.js?v=1.0.0'];

  function city(id, name, country, title, files = standard, dependencies = [], version = '1.0.0') {
    const scripts = dependencies.concat(files.map(file => 'worlds/' + id + '/' + file + '.js?v=' + version));
    return { id, name, country, title, scripts };
  }

  global.PixelCity.registerManifest([
    city('busan', 'Busan', 'Korea', 'Gwangan Bridge, Haeundae & Jagalchi Harbor'),
    city('seoul', 'Seoul', 'Korea', 'Namsan & Seoul Panorama', standard, [], '1.0.1'),
    city('napoli', 'Napoli', 'Italy', 'Mediterranean Racing Championship'),
    city('bang-bao', 'Bang Bao', 'Thailand', 'Bang Bao Pier & Koh Chang Lagoon', split),
    city('preikestolen', 'Preikestolen', 'Norway', 'Pulpit Rock & Lysefjord (604m)', split),
    city('niagara', 'Niagara Falls', 'Canada / USA', 'Horseshoe Falls, Goat Island & Table Rock Promenade', split),
    city('mexico-city', 'Mexico City', 'Mexico', 'Bellas Artes, the Zocalo & the Valley of Mexico', standard, street),
    city('ibiza', 'Ibiza', 'Spain', 'Dalt Vila & the Port of Ibiza', standard, street),
    city('berlin', 'Berlin', 'Germany', 'Brandenburg Gate, Fernsehturm & the Spree', standard, street),
    city('ho-chi-minh', 'Ho Chi Minh City', 'Vietnam', 'Saigon River, Landmark 81 & Ben Thanh Market', standard, street),
    city('shanghai', 'Shanghai', 'China', 'The Bund, Oriental Pearl & Lujiazui Twilight', standard, street),
    city('new-york', 'New York', 'USA', 'Manhattan Skyline, Brooklyn Bridge & Central Park', standard, street),
    city('kyoto', 'Kyoto', 'Japan', 'Kiyomizu-dera, Yasaka Pagoda, Fushimi Inari & Kamo River', standard, street),
    city('sydney', 'Sydney', 'Australia', 'Sydney Opera House, Harbour Bridge & Circular Quay', standard, street),
    city('istanbul', 'Istanbul', 'Turkey', 'Hagia Sophia, Blue Mosque, Galata Tower & the Bosphorus', standard, street),
    city('rio', 'Rio de Janeiro', 'Brazil', 'Christ the Redeemer, Sugarloaf Mountain & Copacabana', standard, street),
    city('paris', 'Paris', 'France', 'Eiffel Tower, Louvre Pyramid, Notre-Dame & the Seine', standard, street),
    city('london', 'London', 'United Kingdom', 'Big Ben, London Eye, Tower Bridge & the Thames', standard, street),
    city('cairo', 'Cairo', 'Egypt', 'Great Pyramids of Giza, Sphinx, Cairo Tower & the Nile', standard, street),
    city('singapore', 'Singapore', 'Singapore', 'Marina Bay Sands, Supertree Grove, Merlion & Singapore Flyer', standard, street)
  ]);
})(window);
