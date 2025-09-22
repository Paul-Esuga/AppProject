import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import TagScroll from '../components/Tasks/TagScroll'
import { status } from '../static/tags'
import css from '../static/colors'
import JobSection from '../components/Jobs/JobSection'

const MyJobs = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.taskHeader}>
        <Text style={styles.taskHeaderText}>My Tasks</Text>
      </View>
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

  taskHeader: {
    backgroundColor: css.blue,
    width: '100%',
    padding: 20,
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

export default MyJobs