import { Redirect } from 'expo-router'
import { useAuth } from '@/context/AuthContext'

const DashboardHome = () => {
  const { user } = useAuth()

  if (!user) return <Redirect href="/(auth)/login" />

  switch (user.role_id) {
    case 1:
      return <Redirect href="/(dashboards)/superadmin" />
    case 2:
      return <Redirect href="/(dashboards)/doctor" />
    case 3:
      return <Redirect href="/(dashboards)/clinic" />
    default:
      return <Redirect href="/(dashboards)/index" />
  }
}

export default DashboardHome
