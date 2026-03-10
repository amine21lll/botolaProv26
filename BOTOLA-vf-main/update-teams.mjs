import fs from 'fs'

const path = './lib/data/teams.ts'
let content = fs.readFileSync(path, 'utf8')

// Replace js-salmi with UTS
content = content.replace(`id: 'js-salmi',
    name: 'Jeunesse Sportive Salmi',
    shortName: 'JSSalmi',
    logo: '/logos/teams/js-salmi.jpg',
    city: 'Salmi',
    stadium: 'stade-municipal-salmi',
    founded: 1978,
    colors: { primary: '#007A33', secondary: '#FFFFFF' },`,
    `id: 'uts',
    name: 'Union Touarga Sport',
    shortName: 'UTS',
    logo: '/logos/teams/uts.png',
    city: 'Rabat',
    stadium: 'complexe-moulay-abdellah',
    founded: 1969,
    colors: { primary: '#FFD700', secondary: '#000000' },`)
content = content.replace(`description: 'La Jeunesse Sportive de Salmi est un nouveau venu dans la Botola Pro. Le club représente la région de l\\'Oriental marocain.'`,
    `description: 'L\\'Union Touarga Sport (UTS) est un club basé à Rabat. C\\'est un club ambitieux de la capitale.'`)

// Replace renaissance-zemamra with CODM
content = content.replace(`id: 'renaissance-zemamra',
    name: 'Renaissance Club de Zemamra',
    shortName: 'RCZ',
    logo: '/logos/teams/renaissance-zemamra.jpg',
    city: 'Zemamra',
    stadium: 'stade-municipal-zemamra',
    founded: 1977,
    colors: { primary: '#007A33', secondary: '#FFD700' },`,
    `id: 'codm',
    name: 'Club Omnisports de Meknès',
    shortName: 'CODM',
    logo: '/logos/teams/codm.png',
    city: 'Meknès',
    stadium: 'stade-d-honneur-meknes',
    founded: 1962,
    colors: { primary: '#E30613', secondary: '#FFFFFF' },`)
content = content.replace(`description: 'La Renaissance de Zemamra est un club de la région de Casablanca-Settat. Promu en première division, le club représente la petite ville de Zemamra.'`,
    `description: 'Le Club Omnisports de Meknès (CODM) est un club historique représentant la ville ismaélienne. Champion du Maroc en 1995.'`)

// Replace HUSA and MAS logos
content = content.replace(`logo: '/logos/teams/husa-agadir.jpg',`, `logo: '/logos/teams/husa.png',`)
content = content.replace(`logo: '/logos/teams/maghreb-fes.jpg',`, `logo: '/logos/teams/mas.png',`)

// Replace remaining .jpg with ui-avatars, extracting shortName and colors where possible
// Actually, it's easier to just do a smart regex replace on the whole text.
const teamsRegex = /id: '([^']+)',\s+name: '([^']+)',\s+shortName: '([^']+)',\s+logo: '([^']+)',\s+city: '([^']+)',\s+stadium: '([^']+)',\s+founded: (\d+),\s+colors: \{\s+primary: '([^']+)',/g;

content = content.replace(teamsRegex, (match, id, name, shortName, logo, city, stadium, founded, primary) => {
    if (logo.endsWith('.png')) {
        return match; // Keep the real ones
    }
    const colorNoHash = primary.replace('#', '')
    const newLogo = \`https://ui-avatars.com/api/?name=\${encodeURIComponent(shortName)}&background=\${colorNoHash}&color=fff&size=200\`
  return match.replace(logo, newLogo)
})

fs.writeFileSync(path, content, 'utf8')
console.log('Update complete')
