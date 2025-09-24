import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import css from '../../static/colors'
import { useNavigation } from '@react-navigation/native'
import { naviType } from '../Navigation'

const AddTask = ({ navigation }: naviType) => {
  return (
    <View style={styles.container}>
      <Pressable style={styles.button}
        onPress={() => {
          navigation.navigate("NewTask")
        }}
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>

    </View>
  )
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 20,
    bottom: 12,
    height: 55,
    width: 55,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: css.blue,
    alignContent: 'center',
    flex: 1
  },
  buttonText: {
    color: css.white,
    fontSize: 45,
    fontWeight: '500',
    textAlign: 'center',
    alignSelf: 'center',
    // backgroundColor: 'pink',
    lineHeight: 45
  },
  container: {
    // position: 'relative',
    backgroundColor: css.deepblack
  }
})

export default AddTask