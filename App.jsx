import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text style={styles.text}>hello world</Text>
      <Image source={{uri:"https://i0.wp.com/picjumbo.com/wp-content/uploads/silhouettes-of-hawaiian-palms-at-a-gorgeous-sunset-free-image.jpeg?h=800&quality=800"}} style={{width:200,height:200}} />
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  }
})