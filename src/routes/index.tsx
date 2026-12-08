import { createFileRoute } from '@tanstack/react-router'
import Box from '@mui/material/Box'
import Career from '../components/HomePage/Career'
import Container from '@mui/material/Container'
import Projects from '#/components/HomePage/Projects'
import Social from '#/components/HomePage/Social'
import Typography from '@mui/material/Typography'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <Box sx={{ width: '100%' }}>
      <Container>
        <Typography variant="h1" sx={{ mb: 2 }}>
          Dagan Spano
        </Typography>

        {/* <Paper sx={{ mb: 2, p: 2 }}>
          <Typography variant="body1">
            Welcome to my portfolio... ...blah blah blah...
          </Typography>
        </Paper> */}

        {/* Social Items */}

        <Typography variant="h2" sx={{ my: 2 }}>
          Social
        </Typography>

        <Social />

        {/* Career Items */}

        <Typography variant="h2" sx={{ my: 2 }}>
          Career
        </Typography>

        <Career />

        {/* Projects */}

        <Typography variant="h2" sx={{ my: 2 }}>
          Projects
        </Typography>

        <Projects />
      </Container>
    </Box>
  )
}
