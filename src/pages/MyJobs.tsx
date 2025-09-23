import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import TagScroll from '../components/Tasks/TagScroll'
import { status } from '../static/tags'
import css from '../static/colors'
import JobSection from '../components/Jobs/JobSection'
import Header from '../components/Header'

const MyJobs = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Header title='My Tasks' />
      <TagScroll tags={status} />
      <JobSection />
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fffdd0',
    padding: 15,
    paddingTop: 50,
  },
})

export default MyJobs