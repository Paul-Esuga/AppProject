import { View, Text, FlatList } from 'react-native'
import React from 'react'
import TaskCard from './TaskCard'
import { taskList } from '../../static/taskList'
import { CardType } from '../../static/taskList'

type itemType = {
  item: CardType
}

const TaskSection = () => {
  const renderItem = ({ item }: itemType) => <TaskCard title={item.title} tag={item.tag} description={item.description} price={item.price} time={item.time} />
  return (
    <View>
      <FlatList
        data={taskList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        style={{ height: 495, paddingTop: 10, marginTop: 10, paddingHorizontal: 8 }}
      ></FlatList>
      {/* <TaskCard /> */}
    </View>
  )
}

export default TaskSection