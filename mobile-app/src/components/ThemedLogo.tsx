import { Image, ImageSourcePropType, useColorScheme } from 'react-native'

const ThemedLogo = () => {
  const colorScheme = useColorScheme()
  
  const logo = colorScheme === 'dark' ? require('@/assets/img/logo_dark.png') : require('@/assets/img/logo_light.png')

  return (
    <Image source={logo as ImageSourcePropType} />
  )
}

export default ThemedLogo