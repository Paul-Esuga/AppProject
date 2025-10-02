import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native'
import React from 'react'

const Onboard = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 60 }}>
        <Image source={require('../../assets/logo1.png')} style={styles.image} />
        <Text style={styles.textHeading}>
          <Text style={{ color: '#0c1355' }}>Task</Text>
          <Text style={{ color: '#af9952' }}>Market</Text>
        </Text>
        <Text style={styles.textSubHeading}>Everything at your fingertips</Text>
      </View>
      <Pressable
        onPress={() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }]
          })
        }}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Proceed</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignContent: 'center',
    backgroundColor: '#6f4028',
    width: '90%',
    height: 50,
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'center'
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#fff',
    textAlign: 'center'
  },
  container: {
    flex: 1,
    backgroundColor: '#fffdd0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center'
  },
  textHeading: {
    fontSize: 50,
    fontWeight: '800',
    textAlign: 'center'
  },
  textSubHeading: {
    fontWeight: '500',
    fontSize: 20,
    color: '#6f4028',
    textAlign: 'center'
  }

})

export default Onboard