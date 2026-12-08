import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import {
  barWidth,
  markerHeight,
  markerWidth,
  maxHeight,
  paddingTop,
} from './constants'

export default function YearTimeline({
  yearTicks,
  markerTop,
  markerYear,
}: {
  /** Year labels and their positions along the timeline */
  yearTicks: { year: number; top: number }[]
  /** Marker top position */
  markerTop: number | null
  /** Year at the marker position */
  markerYear: number | null
}) {
  return (
    <Box sx={{ position: 'relative', py: `${paddingTop}px` }}>
      <Box
        sx={{
          bgcolor: 'white',
          width: barWidth,
          height: maxHeight,
          borderRadius: 999,
        }}
      />

      {/* Year Ticks */}

      {yearTicks.map(({ year, top }) => (
        <Typography
          key={year}
          variant="caption"
          sx={{
            position: 'absolute',
            top,
            right: barWidth + 8,
            transform: 'translateY(-50%)',
            color: 'text.secondary',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          {year}
        </Typography>
      ))}

      {/* Year Marker */}

      {markerTop !== null && (
        <Box
          sx={{
            position: 'absolute',
            top: markerTop,
            left: barWidth / 2 - markerWidth / 2,
            zIndex: 1,
            bgcolor: 'white',
            color: 'common.black',
            width: markerWidth,
            height: markerHeight,
            borderRadius: 999,
            boxShadow: 3,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            {markerYear}
          </Typography>
        </Box>
      )}
    </Box>
  )
}
