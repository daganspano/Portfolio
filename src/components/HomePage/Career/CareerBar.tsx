import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { ColorPalette } from '#/constants/color'
import {
  barWidth,
  labelWidth,
  markerHeight,
  maxHeight,
  paddingTop,
} from './constants'

export default function CareerBar({
  company,
  position,
  color,
  marginTopPx,
  heightPx,
  isActive,
  opacity,
  markerTop,
  markerCenter,
}: {
  /** Company name */
  company: string
  /** Position title */
  position: string
  /** Bar color palette */
  color: ColorPalette
  /** Distance from the top of the track to the bar */
  marginTopPx: number
  /** Bar height */
  heightPx: number
  /** Whether the bar is under the marker */
  isActive: boolean
  /** Bar opacity */
  opacity: number
  /** Marker top position */
  markerTop: number | null
  /** Marker center position */
  markerCenter: number | null
}) {
  /** Bar gradient background */
  const gradient = `linear-gradient(to right, ${color[700]}, ${color[500]} 25%, ${color[400]} 50%, ${color[500]} 75%, ${color[700]})`

  return (
    <Box
      sx={{
        position: 'relative',
        py: `${paddingTop}px`,
        opacity,
        transition: 'opacity 0.2s',
      }}
    >
      {/* Bar Track */}

      <Box
        sx={{
          position: 'absolute',
          top: paddingTop,
          left: 0,
          width: barWidth,
          height: maxHeight,
          bgcolor: 'action.hover',
          borderRadius: 999,
        }}
      />

      {/* Bar Fill */}

      <Box
        sx={{
          position: 'relative',
          width: barWidth,
          height: heightPx,
          mt: `${marginTopPx}px`,
          borderRadius: 999,
          bgcolor: color[500],
          backgroundImage: gradient,
          boxShadow: isActive ? `0 0 16px ${color[500]}99` : 'none',
          transform: isActive ? 'scaleX(1.25)' : 'none',
          transition: 'box-shadow 0.2s, transform 0.2s',
        }}
      />

      {/* Bar Marker and Label */}

      {isActive && (
        <>
          <Box
            sx={{
              position: 'absolute',
              top: markerTop,
              left: barWidth / 2 - markerHeight / 2,
              bgcolor: color[500],
              backgroundImage: gradient,
              width: markerHeight,
              height: markerHeight,
              borderRadius: 999,
              border: '4px solid white',
              boxShadow: 3,
              pointerEvents: 'none',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: markerCenter,
              left: barWidth / 2 + markerHeight / 2 + 8,
              transform: 'translateY(-50%)',
              width: labelWidth,
              zIndex: 1,
              px: 1.5,
              py: 1,
              bgcolor: 'background.paper',
              borderLeft: `4px solid ${color[500]}`,
              borderRadius: 1,
              boxShadow: 3,
              pointerEvents: 'none',
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {company}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {position}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  )
}
