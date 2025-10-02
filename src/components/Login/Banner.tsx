import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

const Banner = () => {
  return (
    <View style={{ marginBottom: 50 }}>
      <Image source={require('../../../assets/logo1.png')} style={styles.image} />
      <Text style={styles.textHeading}>
        <Text style={{ color: '#0c1355ff' }}>Task</Text>
        <Text style={{ color: '#af9952' }}>Market</Text>
      </Text>
      <Text style={styles.textSubHeading}>Everything at your fingertips</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  image: {
    width: 80,
    height: 80,
    alignSelf: 'center'
  },
  textHeading: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center'
  },
  textSubHeading: {
    fontWeight: '500',
    fontSize: 12,
    color: '#6f4028',
    textAlign: 'center'
  }
})

export default Banner