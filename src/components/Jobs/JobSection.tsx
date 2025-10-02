import { View, FlatList } from 'react-native'
import React from 'react'
import JobCard from './JobCard'
import { jobList } from '../../static/taskList'
import { JobCardType } from '../../static/taskList'
import { useQueries, useQuery } from '@tanstack/react-query'
import { fetchJobs } from '../../api/api'

type itemType = {
  item: JobCardType
}

const JobSection = () => {
  const query = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
    refetchInterval: 1000 * 60 * 2,
    refetchOnMount: true
  })
  const renderItem = ({ item }: itemType) => <JobCard title={item.title} tag={item.tag} customer={item.customer} status={item.status} budget={item.budget} time={item.time} />
  return (
    <View>
      {query.data && <FlatList
        data={query.data.data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        style={{ height: 560, paddingTop: 10, marginTop: 10, paddingHorizontal: 8 }}
      ></FlatList>}
      {/* <TaskCard /> */}
    </View>
  )
}

export default JobSection