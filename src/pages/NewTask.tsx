import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Header from '../components/Header'
import css from '../static/colors'
import TaskForm from '../components/Tasks/TaskForm'

const NewTask = () => {
  return (
    <View style={styles.container}>
      <Header title='Post New Task' />
      <TaskForm />
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: css.cream,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingTop: 40
  }

})

export default NewTask