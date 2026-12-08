import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { useEffect, useRef, useState } from 'react'
import { blue, purple, red, type ColorPalette } from '#/constants/color'
import CareerBar from './CareerBar'
import YearTimeline from './YearTimeline'
import { columnGap, markerHeight, maxHeight, paddingTop } from './constants'

export default function Career() {
  /*********************
   ***** Constants *****
   *********************/

  /** Career entries shown on the timeline */
  const careerItems: {
    company: string
    position: string
    description: string
    color: ColorPalette
    startDate: Date
    endDate?: Date
  }[] = [
    {
      company: 'Kansas State University',
      position: 'Computer Science',
      description:
        'Pursuing a Bachelor of Science in Computer Science with a focus on software development and algorithms.',
      color: purple,
      startDate: new Date('2023-08-01T00:00:00'),
      endDate: new Date('2027-05-01T00:00:00'),
    },
    {
      company: 'Wilson & Company',
      position: 'Full Stack Web Developer Intern',
      description:
        'Worked on developing and maintaining web applications using modern web technologies.',
      color: blue,
      startDate: new Date('2024-07-01T00:00:00'),
      endDate: undefined,
    },
    {
      company: 'Test',
      position: '2021 - 2024 test',
      description:
        'Worked on developing and maintaining web applications using modern web technologies.',
      color: red,
      startDate: new Date('2021-07-01T00:00:00'),
      endDate: new Date('2024-07-01T00:00:00'),
    },
  ]

  /** Earliest start date across all career entries */
  const careerStart = careerItems.reduce((earliest, item) => {
    return item.startDate < earliest ? item.startDate : earliest
  }, new Date())

  /******************
   ***** States *****
   ******************/

  /** Marker top position */
  const [markerTop, setMarkerTop] = useState<number | null>(null)

  /*****************
   ***** Hooks *****
   *****************/

  /** Career stack container reference */
  const careerStackRef = useRef<HTMLDivElement>(null)

  /** Move the marker with the mouse and keep it in place on scroll */
  useEffect(() => {
    let lastClientY: number | null = null

    const updateMarker = () => {
      const stack = careerStackRef.current
      if (!stack || lastClientY === null) return
      const rect = stack.getBoundingClientRect()
      const y = lastClientY - rect.top - markerHeight / 2
      setMarkerTop(Math.min(Math.max(y, 0), rect.height - markerHeight))
    }

    const handleMouseMove = (e: MouseEvent) => {
      lastClientY = e.clientY
      updateMarker()
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', updateMarker)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', updateMarker)
    }
  }, [])

  /******************
   ***** Render *****
   ******************/

  /** Current time in milliseconds */
  const now = Date.now()
  /** Timeline scale (pixels per millisecond) */
  const pixelsPerMillisecond =
    maxHeight / Math.max(now - careerStart.getTime(), 1)
  /** Year at the marker position */
  const markerYear =
    markerTop === null
      ? null
      : new Date(now - markerTop / pixelsPerMillisecond).getFullYear()
  /** Marker center position */
  const markerCenter = markerTop === null ? null : markerTop + markerHeight / 2

  /** Year labels and their positions along the timeline */
  const yearTicks: { year: number; top: number }[] = []
  for (
    let year = careerStart.getFullYear() + 1;
    year <= new Date(now).getFullYear();
    year++
  ) {
    yearTicks.push({
      year,
      top:
        paddingTop +
        pixelsPerMillisecond * (now - new Date(year, 0, 1).getTime()),
    })
  }

  /** Career entries with bar positions and active state */
  const careerBars = careerItems.map((item) => {
    const start = item.startDate.getTime()
    const end =
      item.endDate && item.endDate.getTime() < now
        ? item.endDate.getTime()
        : now
    const marginTopPx = pixelsPerMillisecond * (now - end)
    const heightPx = pixelsPerMillisecond * (end - start)
    const barTop = paddingTop + marginTopPx
    const isActive =
      markerCenter !== null &&
      markerCenter >= barTop &&
      markerCenter <= barTop + heightPx
    return { ...item, marginTopPx, heightPx, isActive }
  })

  /** Whether any bar is under the marker */
  const anyActive = careerBars.some((bar) => bar.isActive)
  /** Dim inactive bars while another bar is active */
  const barOpacity = (isActive: boolean) => (!anyActive || isActive ? 1 : 0.35)

  return (
    <Paper sx={{ p: 3, mb: 2 }}>
      <Stack
        ref={careerStackRef}
        direction="row"
        sx={{
          position: 'relative',
          gap: `${columnGap}px`,
          justifyContent: 'center',
        }}
      >
        {/* Dashed Line */}

        {markerCenter !== null && (
          <Box
            sx={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: markerCenter,
              borderTop: '1px dashed',
              borderColor: 'divider',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Year Timeline */}

        <YearTimeline
          yearTicks={yearTicks}
          markerTop={markerTop}
          markerYear={markerYear}
        />

        {/* Career Bars */}

        {careerBars.map(
          ({ company, position, color, marginTopPx, heightPx, isActive }) => (
            <CareerBar
              key={position}
              company={company}
              position={position}
              color={color}
              marginTopPx={marginTopPx}
              heightPx={heightPx}
              isActive={isActive}
              opacity={barOpacity(isActive)}
              markerTop={markerTop}
              markerCenter={markerCenter}
            />
          ),
        )}
      </Stack>
    </Paper>
  )
}
