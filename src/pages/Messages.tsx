import { View, StyleSheet, Text } from 'react-native'
import React from 'react'
import css from '../static/colors'
import { naviType } from '../components/Navigation'

const Messages = ({ navigation }: naviType) => {
  return (
    <View style={styles.container}>
      <Text>Messages</Text>
    </View >
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: css.cream,
    padding: 15,
    paddingTop: 50,
  }
})

export default Messages