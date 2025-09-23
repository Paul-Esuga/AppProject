import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import css from '../static/colors'

const Header = ({ title }: { title: string }) => {
  return (
    <View style={styles.taskHeader}>
      <Text style={styles.taskHeaderText}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  taskHeader: {
    backgroundColor: css.blue,
    width: '100%',
    padding: 16,
    paddingLeft: 30,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10
  },
  taskHeaderText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 30
  }
})

export default Header