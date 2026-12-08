import { useColorScheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import IconButton from '@mui/material/IconButton'
import LightModeIcon from '@mui/icons-material/LightMode'
import Stack from '@mui/material/Stack'

export default function Header() {
  const { mode, setMode } = useColorScheme()

  function handleModeSwitch() {
    setMode(mode === 'light' ? 'dark' : 'light')
  }

  return (
    <header>
      <Box
        sx={{
          maxWidth: 1600,
          height: '100%',
          px: 4,
          py: 2,
          mx: 'auto',
          position: 'relative',
          backgroundColor: 'background.paper',
        }}
      >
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
      </Box>
    </header>
  )
}
