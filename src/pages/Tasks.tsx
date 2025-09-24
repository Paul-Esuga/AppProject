import { View, StyleSheet } from 'react-native'
import React from 'react'
import css from '../static/colors'
import TagScroll from '../components/Tasks/TagScroll'
import TaskSection from '../components/Tasks/TaskSection'
import { tags } from '../static/tags'
import TaskSearch from '../components/Tasks/TaskSearch'
import AddTask from '../components/Tasks/AddTask'
import { naviType } from '../components/Navigation'

const Tasks = ({ navigation }: naviType) => {
  return (
    <View style={styles.container}>
      <TaskSearch />
      <TagScroll tags={tags} />
      <TaskSection />
      <AddTask navigation={navigation} />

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

export default Tasks