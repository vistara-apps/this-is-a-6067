// Name generation algorithms for different categories

const planetPrefixes = ['Aer', 'Zeph', 'Keth', 'Vor', 'Nyx', 'Zel', 'Quar', 'Thel', 'Mor', 'Lyr', 'Vex', 'Rho', 'Syl', 'Kor', 'Dex'];
const planetSuffixes = ['ion', 'ara', 'eth', 'onis', 'andra', 'uria', 'ium', 'eos', 'yne', 'is', 'us', 'or', 'an', 'ix', 'ul'];

const characterFirstNames = ['Aelred', 'Branwen', 'Caelan', 'Dara', 'Elowen', 'Finn', 'Gwendolyn', 'Hale', 'Isla', 'Jasper', 'Kira', 'Leander', 'Mira', 'Nolan', 'Orla'];
const characterLastNames = ['Ashworth', 'Blackthorne', 'Cromwell', 'Drakemoor', 'Everhart', 'Frostborne', 'Goldmane', 'Hawkwind', 'Ironforge', 'Shadowbane', 'Stormcrest', 'Winterfall'];

const weaponTypes = ['Blade', 'Sword', 'Axe', 'Hammer', 'Bow', 'Staff', 'Dagger', 'Spear', 'Mace', 'Wand'];
const weaponAdjectives = ['Burning', 'Frozen', 'Shadow', 'Light', 'Storm', 'Blood', 'Ancient', 'Cursed', 'Sacred', 'Void', 'Crystal', 'Dragon'];

const locationTypes = ['Haven', 'Hollow', 'Vale', 'Ridge', 'Falls', 'Bay', 'Crossing', 'Gate', 'Point', 'Ford', 'Watch', 'Rest'];
const locationAdjectives = ['Silver', 'Golden', 'Misty', 'Iron', 'Stone', 'White', 'Black', 'Red', 'Green', 'Blue', 'Storm', 'Moon'];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function generateName(category, style = 'fantasy', keywords = '') {
  const seed = keywords.toLowerCase().trim();
  
  switch (category) {
    case 'planet':
      if (seed && planetPrefixes.some(p => p.toLowerCase().includes(seed))) {
        const matchingPrefix = planetPrefixes.find(p => p.toLowerCase().includes(seed));
        return matchingPrefix + getRandomElement(planetSuffixes);
      }
      return getRandomElement(planetPrefixes) + getRandomElement(planetSuffixes);
      
    case 'character':
      const firstName = getRandomElement(characterFirstNames);
      const lastName = getRandomElement(characterLastNames);
      return `${firstName} ${lastName}`;
      
    case 'weapon':
      const adjective = getRandomElement(weaponAdjectives);
      const type = getRandomElement(weaponTypes);
      return `${adjective} ${type}`;
      
    case 'location':
      const locAdjective = getRandomElement(locationAdjectives);
      const locType = getRandomElement(locationTypes);
      return `${locAdjective} ${locType}`;
      
    default:
      return 'Unknown';
  }
}

export function generateLore(name, category, style = 'fantasy') {
  const loreTemplates = {
    planet: [
      `${name} orbits a dying star, its crimson skies hiding ancient secrets beneath layers of crystalline dust.`,
      `The floating continents of ${name} drift through perpetual twilight, connected by bridges of pure energy.`,
      `${name} was once a thriving world until the Great Convergence shattered its moons into a deadly asteroid belt.`,
      `Beneath ${name}'s frozen surface lies an ocean teeming with bioluminescent creatures that sing in harmony.`,
      `${name} experiences seasons that last centuries, and its inhabitants have adapted to survive the extremes.`
    ],
    character: [
      `${name} was born during the eclipse of three moons, a sign the elders claimed would bring either great fortune or terrible doom.`,
      `Once a member of the royal guard, ${name} now wanders the borderlands seeking redemption for a past betrayal.`,
      `${name} possesses the rare ability to commune with spirits, a gift that has made them both revered and feared.`,
      `The scholar ${name} discovered the lost archives beneath the sunken city, forever changing their understanding of history.`,
      `${name} leads a band of rebels fighting against the tyrannical regime that destroyed their homeland.`
    ],
    weapon: [
      `The ${name} was forged in the heart of a dying star, its blade humming with cosmic energy that can cut through reality itself.`,
      `Legend speaks of the ${name}, a weapon that chooses its wielder and grants them power over the elements.`,
      `The ${name} was lost for centuries until it was discovered in the tomb of an ancient warrior-king.`,
      `Crafted by the master smith Thorgan, the ${name} is said to grow stronger with each battle it witnesses.`,
      `The ${name} bears ancient runes that glow when danger approaches, warning its bearer of impending threats.`
    ],
    location: [
      `${name} stands at the crossroads of three kingdoms, making it a hub for traders, spies, and wanderers alike.`,
      `The ruins of ${name} are haunted by the spirits of those who fell defending it during the last great war.`,
      `${name} is built upon a network of underground springs that are said to have healing properties.`,
      `Travelers speak of ${name} as a place where time moves differently, and some who enter emerge decades older.`,
      `${name} serves as a sanctuary for those seeking refuge from the chaos of the outside world.`
    ]
  };

  const templates = loreTemplates[category] || loreTemplates.location;
  return getRandomElement(templates);
}