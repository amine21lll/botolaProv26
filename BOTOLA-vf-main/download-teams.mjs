import fs from 'fs'
import path from 'path'

const logos = {
    'wydad-ac': 'https://commons.wikimedia.org/wiki/Special:FilePath/Wydad_Athletic_Club_logo.svg',
    'raja-ca': 'https://commons.wikimedia.org/wiki/Special:FilePath/Raja_Casablanca_logo.svg',
    'as-far': 'https://commons.wikimedia.org/wiki/Special:FilePath/AS_FAR_logo.svg',
    'fus-rabat': 'https://commons.wikimedia.org/wiki/Special:FilePath/Fath_Union_Sport.svg',
    'rs-berkane': 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_Renaissance_de_Berkane.png',
    'olympic-safi': 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_Olympique_de_Safi.png',
    'difaa-el-jadida': 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_du_Difa%C3%A2_Hassani_d%27El_Jadida.svg',
    'ittihad-tanger': 'https://commons.wikimedia.org/wiki/Special:FilePath/IR_Tanger_logo.png',
    'moghreb-tetouan': 'https://commons.wikimedia.org/wiki/Special:FilePath/Moghreb_Tetouan.png',
    'chabab-mohammedia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_SCCM.svg',
    'youssoufia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_du_CAY_Berrechid.png',
    'js-soualem': 'https://commons.wikimedia.org/wiki/Special:FilePath/JSS_Club_Logo.png'
}

const dir = path.join(process.cwd(), 'public', 'logos', 'teams')

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
}

const download = async (url, dest) => {
    try {
        const response = await fetch(url + '?width=400', {
            headers: {
                'User-Agent': 'BotolaTicketDemo/1.0 (https://github.com/example/botola) Node.js/20'
            },
            // follow redirects is default in fetch
        })

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}: ${response.statusText}`)
        }

        // Save as SVG or PNG based on content type
        let finalDest = dest;
        const contentType = response.headers.get('content-type');
        if (contentType === 'image/svg+xml' && finalDest.endsWith('.png')) {
            finalDest = finalDest.replace('.png', '.svg');
        }

        const arrayBuffer = await response.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)
        fs.writeFileSync(finalDest, buffer)
        return finalDest;
    } catch (error) {
        if (fs.existsSync(dest)) fs.unlinkSync(dest)
        if (fs.existsSync(dest.replace('.png', '.svg'))) fs.unlinkSync(dest.replace('.png', '.svg'))
        throw error
    }
}

async function run() {
    console.log('Starting logo downloads...')
    const results = {};
    for (const [id, url] of Object.entries(logos)) {
        console.log(`Downloading ${id}...`)
        try {
            const finalFile = await download(url, path.join(dir, `${id}.png`))
            console.log(`✅ ${id} downloaded as ${path.basename(finalFile)}`)
            results[id] = `/logos/teams/${path.basename(finalFile)}`;
        } catch (e) {
            console.error(`❌ ${id} failed: ${e.message}`)
        }
    }

    console.log('Updating teams.ts...')
    const teamsPath = path.join(process.cwd(), 'lib', 'data', 'teams.ts')
    let content = fs.readFileSync(teamsPath, 'utf8')

    content = content.replace(/logo:\s*['"]([^'"]+)['"]/g, (match, currentLogo) => {
        // extract id from the object
        // It's a bit tricky to safely replace without AST. 
        return match;
    });

    // simpler search and replace for each team
    for (const [id, logoPath] of Object.entries(results)) {
        // we need to replace the logo property for this specific team block
        const teamRegex = new RegExp(`id:\\s*'${id}'[\\s\\S]*?logo:\\s*'[^']+'`, 'g');
        content = content.replace(teamRegex, (match) => {
            return match.replace(/logo:\s*'[^']+'/, `logo: '${logoPath}'`);
        });
    }

    fs.writeFileSync(teamsPath, content, 'utf8')
    console.log('Complete!')
}

run()
