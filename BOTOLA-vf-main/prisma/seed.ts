import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // 1. Create Stadiums
  const stadium1 = await prisma.stadium.upsert({
    where: { id: 'stadium-1' },
    update: {},
    create: {
      id: 'stadium-1',
      name: 'Stade Mohammed V',
      city: 'Casablanca',
      capacity: 67000,
      image: '/stades/mohammed-v.jpg',
      address: 'Rue Ahmed Lazrak, Casablanca',
      description: 'Le temple du football casablancais.'
    },
  })

  const stadium2 = await prisma.stadium.upsert({
    where: { id: 'stadium-2' },
    update: {},
    create: {
      id: 'stadium-2',
      name: 'Stade Adrar',
      city: 'Agadir',
      capacity: 45480,
      image: '/stades/adrar.jpg',
      address: 'Agadir, Maroc',
      description: 'Un stade moderne niché entre mer et montagnes.'
    },
  })

  // 2. Create Teams
  const team1 = await prisma.team.upsert({
    where: { name: 'Raja Club Athletic' },
    update: {},
    create: {
      name: 'Raja Club Athletic',
      shortName: 'RCA',
      logo: '/logos/teams/raja-ca.png',
      description: 'L\'un des clubs les plus titrés du Maroc.',
      founded: 1949,
      primaryColor: '#007A33',
      secondaryColor: '#FFFFFF'
    },
  })

  const team2 = await prisma.team.upsert({
    where: { name: 'Wydad Athletic Club' },
    update: {},
    create: {
      name: 'Wydad Athletic Club',
      shortName: 'WAC',
      logo: '/logos/teams/wydad-ac.png',
      description: 'Le rival historique, club de la nation.',
      founded: 1937,
      primaryColor: '#E30613',
      secondaryColor: '#FFFFFF'
    },
  })

  const team3 = await prisma.team.upsert({
    where: { name: 'Hassania Agadir' },
    update: {},
    create: {
      name: 'Hassania Agadir',
      shortName: 'HUSA',
      logo: '/logos/teams/husa.png',
      description: 'La fierté du Souss.',
      founded: 1946,
      primaryColor: '#E30613',
      secondaryColor: '#FFFFFF'
    },
  })

  // 3. Create Matches
  // Clear existing matches to avoid duplicates or conflicts during re-seed
  await prisma.match.deleteMany({})

  await prisma.match.create({
    data: {
      date: new Date('2026-03-25T20:00:00Z'),
      homeTeamId: team1.id,
      awayTeamId: team2.id,
      stadiumId: stadium1.id,
      status: 'SCHEDULED',
      price: 50.0,
      journee: 18
    }
  })

  await prisma.match.create({
    data: {
      date: new Date('2026-03-28T18:00:00Z'),
      homeTeamId: team3.id,
      awayTeamId: team1.id,
      stadiumId: stadium2.id,
      status: 'SCHEDULED',
      price: 40.0,
      journee: 18
    }
  })

  await prisma.match.create({
    data: {
      date: new Date('2026-04-05T20:00:00Z'),
      homeTeamId: team2.id,
      awayTeamId: team3.id,
      stadiumId: stadium1.id,
      status: 'SCHEDULED',
      price: 45.0,
      journee: 19
    }
  })

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
