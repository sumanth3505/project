export function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export function formatDateRelative(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = date.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  if (diffDays > 0 && diffDays <= 7) return `In ${diffDays} days`
  if (diffDays < 0) return 'Past due'
  
  return formatDate(dateString)
}

export function calculateQuizScore(answers) {
  const streamScores = {
    Science: 0,
    Commerce: 0,
    Arts: 0,
    Vocational: 0
  }
  
  // Simple scoring logic based on answer patterns
  answers.forEach(answer => {
    if (answer.category) {
      streamScores[answer.category] += answer.weight || 1
    }
  })
  
  // Sort streams by score
  const ranked = Object.entries(streamScores)
    .sort(([,a], [,b]) => b - a)
    .map(([stream]) => stream)
  
  return {
    streamsRanked: ranked,
    aptitude: Math.max(...Object.values(streamScores))
  }
}

export function getInitials(name) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}