import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppShell } from './AppShell'
import { DashboardPage } from '../pages/DashboardPage'
import { WorkflowLabPage } from '../pages/WorkflowLabPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'mission/:missionId', element: <WorkflowLabPage /> },
    ],
  },
])

export function Router() {
  return <RouterProvider router={router} />
}
