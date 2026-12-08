import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import ImageCard from '#/components/ImageCard'

export default function Projects() {
  const projects: {
    name: string
    company: string
    link: string
    image?: string
  }[] = [
    {
      name: 'Hit Tracker',
      company: 'Personal',
      link: '/',
      image: '/images/tempImg.png',
    },
    { name: 'GuestPass', company: 'Wilson & Company', link: '/wilsonProjects' },
  ]

  return (
    <Grid container spacing={2}>
      {projects.map((project) => (
        <Grid key={project.name} size={{ xs: 12, md: 4 }}>
          <a href={project.link} style={{ textDecoration: 'none' }}>
            <ImageCard
              name={project.name}
              company={project.company}
              image={project.image}
            />
          </a>
        </Grid>
      ))}

      <Button
        onClick={() => alert('Reviewing is under construction')}
        fullWidth
      >
        Leave a Review
      </Button>
    </Grid>
  )
}
