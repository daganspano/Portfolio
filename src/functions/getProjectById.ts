import { createServerFn } from '@tanstack/react-start'
import { ObjectId } from 'mongodb'
import { db } from '@/functions'
import type { ProjectDetailed } from '@/types'

export const getProjectById = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: formId }) => {
    const dbResponse = await db()
      .collection('projects')
      .findOne<ProjectDetailed>({ _id: new ObjectId(formId) })

    if (!dbResponse) throw new Error(`Project with ID ${formId} not found`)

    const project: ProjectDetailed = {
      ...dbResponse,
      _id: dbResponse._id.toString(),
    }

    return project
  })
