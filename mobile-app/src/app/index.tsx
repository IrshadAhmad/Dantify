import { Redirect } from 'expo-router'

const Home = () => {
  // Redirect to dashboard page
  return <Redirect href="/(dashboards)/index" />
}

export default Home
