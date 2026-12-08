import { useColorScheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import IconButton from '@mui/material/IconButton'
import LightModeIcon from '@mui/icons-material/LightMode'
import Stack from '@mui/material/Stack'
import Container from '@mui/material/Container'
import { secondaryColor } from '#/constants/color'

export default function Header() {
  const { mode, setMode } = useColorScheme()

  function handleModeSwitch() {
    setMode(mode === 'light' ? 'dark' : 'light')
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <Box
        sx={(theme) => ({
          width: '100%',
          backgroundColor: secondaryColor[700],
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.4)',
          ...theme.applyStyles('dark', {
            boxShadow: '4px 4px 12px rgba(0, 0, 0, 1)',
          }),
        })}
      >
        <Container>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 2 }}>
            <img
              src="/images/dagan-spano-mark.svg"
              alt="Logo"
              style={{ height: 50, paddingRight: 11 }}
            />
            <Button variant="text" href="/">
              Home
            </Button>
            <Button variant="text" href="/themeTesting">
              Theme Testing
            </Button>
            <Box sx={{ flex: 1 }} />
            <IconButton color="primary" onClick={handleModeSwitch}>
              {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Stack>
        </Container>
      </Box>
    </header>
  )
}
