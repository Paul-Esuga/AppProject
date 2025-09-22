import { View, StyleSheet } from 'react-native'
import React from 'react'
import css from '../static/colors'
import TagScroll from '../components/Tasks/TagScroll'
import TaskSection from '../components/Tasks/TaskSection'
import { tags } from '../static/tags'
import TaskSearch from '../components/Tasks/TaskSearch'

const Tasks = () => {
  return (
    <View style={styles.container}>
      <TaskSearch />
      <TagScroll tags={tags} />
      <TaskSection />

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