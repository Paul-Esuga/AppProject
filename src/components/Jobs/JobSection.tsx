import { View, FlatList } from 'react-native'
import React from 'react'
import JobCard from './JobCard'
import { jobList } from '../../static/taskList'
import { JobCardType } from '../../static/taskList'

type itemType = {
  item: JobCardType
}

const JobSection = () => {
  const renderItem = ({ item }: itemType) => <JobCard title={item.title} tag={item.tag} customer={item.customer} status={item.status} price={item.price} time={item.time} />
  return (
    <View>
      <FlatList
        data={jobList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        style={{ height: 560, paddingTop: 10, marginTop: 10, paddingHorizontal: 8 }}
      ></FlatList>
      {/* <TaskCard /> */}
    </View>
  )
}

export default JobSection