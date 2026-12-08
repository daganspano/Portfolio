import Card from '@mui/material/Card'
import GitHubIcon from '@mui/icons-material/GitHub'
import Grid from '@mui/material/Grid'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import MailIcon from '@mui/icons-material/Mail'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export default function Social() {
  const items: {
    label: string
    href: string
    icon: typeof GitHubIcon
  }[] = [
    {
      label: 'GitHub',
      href: 'https://github.com/daganspano',
      icon: GitHubIcon,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dagan-spano-3a1b503b5/',
      icon: LinkedInIcon,
    },
    { label: 'Email', href: 'mailto:daganspano@gmail.com', icon: MailIcon },
  ]

  return (
    <Grid container spacing={2}>
      {items.map(({ label, href, icon: Icon }) => (
        <Grid key={label} size={{ xs: 12, sm: 4 }}>
          <a href={href} style={{ textDecoration: 'none' }}>
            <Card
              sx={(theme) => ({
                color: 'white',
                bgcolor: 'secondary.main',
                '&:hover': {
                  bgcolor: 'secondary.dark',
                },
              })}
            >
              <Stack
                sx={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                }}
              >
                <Icon sx={{ fontSize: '64px', color: 'primary.main' }} />
                <Typography>{label}</Typography>
              </Stack>
            </Card>
          </a>
        </Grid>
      ))}
    </Grid>
  )
}
