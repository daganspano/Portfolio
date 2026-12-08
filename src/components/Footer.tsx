import Box from '@mui/material/Box'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import MailIcon from '@mui/icons-material/Mail'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Fab from '@mui/material/Fab'
import Container from '@mui/material/Container'

// "Dagan Spano" is ~4.97em wide in Anton, so dividing by 4.8 clips part of the last letter (cqw = footer width)
const nameFontSize =
  'clamp(48px, (100cqw - 32px) / 4.8, (1600px - 120px) / 4.8)'

export default function Footer() {
  const year = new Date().getFullYear()

  const links = [
    { href: 'https://github.com/daganspano', icon: GitHubIcon },
    { href: 'https://www.linkedin.com/in/daganspano', icon: LinkedInIcon },
    { href: 'mailto:daganspano@gmail.com', icon: MailIcon },
  ]

  return (
    <>
      <footer style={{ containerType: 'inline-size' }}>
        <Box
          sx={{
            bgcolor: 'background.paper',
          }}
        >
          <Container>
            <Stack sx={{ gap: 2 }}>
              <Stack
                sx={{
                  gap: 2,
                  flexDirection: 'row',
                }}
              >
                {links.map(({ href, icon: Icon }, index) => (
                  <Fab
                    key={index}
                    size="large"
                    href={href}
                    sx={{
                      color: 'primary.main',
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'primary.main',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: 'primary.main',
                        color: 'background.paper',
                      },
                    }}
                  >
                    <Icon fontSize="large" />
                  </Fab>
                ))}
              </Stack>
              <Typography variant="body2">
                &copy; {year} Dagan Spano. All rights reserved.
              </Typography>
            </Stack>
          </Container>
        </Box>
      </footer>
    </>
  )
}
