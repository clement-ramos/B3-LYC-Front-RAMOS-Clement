export default defineEventHandler(() => {
  const now = Date.now()
  return {
    upcoming: [
      { id: 1, title: 'Atelier peinture', description: 'Découverte de techniques mixtes', location: 'Galerie Arty', date: new Date(now + 86400000).toISOString(), startHour: '09:30', endHour: '12:00', price: '15€', image: 'https://picsum.photos/800/400?random=101' },
      { id: 2, title: 'Concert acoustique', description: 'Soirée musique et rencontre', location: 'Salle des fêtes', date: new Date(now + 172800000).toISOString(), startHour: '20:00', endHour: '22:00', image: 'https://picsum.photos/800/400?random=102' }
    ],
    past: [
      { id: 3, title: 'Expo photo', description: 'Regards sur la ville', location: 'Maison des Arts', date: new Date(now - 604800000).toISOString(), startHour: '14:00', endHour: '16:00', image: 'https://picsum.photos/800/400?random=103' }
    ]
  }
})
