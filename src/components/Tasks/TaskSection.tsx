import { View, Text, FlatList } from 'react-native'
import React from 'react'
import TaskCard from './TaskCard'
import { taskList } from '../../static/taskList'
import { CardType } from '../../static/taskList'
import { useQuery } from '@tanstack/react-query'
import { fetchTasks } from '../../api/api'

type itemType = {
  item: CardType
}

const TaskSection = () => {
  const { data, isError, isLoading, error, isSuccess } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    refetchInterval: 1000 * 60 * 1,
    // onSuccess: () => {console.log('fetch')}

  })

  const renderItem = ({ item }: itemType) => <TaskCard title={item.title} category={item.category} description={item.description} budget={item.budget} time={item.time} />

  if (isLoading) return (<Text>Still loading</Text>)
  isError && (<Text>{error.message}</Text>)
  return (
    <View>
      <FlatList
        data={data?.data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        style={{ height: 495, paddingTop: 10, marginTop: 10, paddingHorizontal: 8 }}
      ></FlatList>
      {/* <TaskCard /> */}
      <Text>{error?.message}</Text>
    </View>
  )
}

export default TaskSection