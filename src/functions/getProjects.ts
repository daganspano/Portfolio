import { createServerFn } from '@tanstack/react-start'
import { db } from '@/functions'
import type { Project } from '@/types'

export const getProjects = createServerFn({ method: 'GET' }).handler(
  async () => {
    const dbResponse = await db()
      .collection('projects')
      .find<Project>({})
      .toArray()

    const projects: Project[] = dbResponse.map((project) => ({
      ...project,
      _id: project._id.toString(),
    }))

    return projects
  },
)
