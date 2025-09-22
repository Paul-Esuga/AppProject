import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native'
import React from 'react'
import { useTaskStore } from '../../static/store'
import css from '../../static/colors'

const TagScroll = ({ tags }: { tags: string[] }) => {
  const { taskChosen, setTaskChosen } = useTaskStore()
  return (
    <View style={{ height: 50 }}>
      <ScrollView horizontal={true} indicatorStyle={'black'} style={{ paddingBottom: 10 }}>
        {tags.map((tag, key) =>
          <Pressable key={key}
            style={[styles.tagBody, { backgroundColor: taskChosen === key ? css.blue : css.cream }]}
            onPress={() => {
              setTaskChosen(key)
            }}
          >
            <Text style={[styles.tagText, { color: taskChosen === key ? css.cream : '#000' }]}>{tag}</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  tagBody: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  tagText: {
    fontSize: 14,
    textAlign: 'center'
  }
})

export default TagScroll