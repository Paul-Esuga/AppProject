import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import css from '../../static/colors'
import { Ionicons } from '@expo/vector-icons'
import type { CardType } from '../../static/taskList'
import { useMutation } from '@tanstack/react-query'
import { addToJobs } from '../../api/api'


const TaskCard = ({ title, category, description, budget, time }: CardType) => {
  const mutation = useMutation({
    mutationFn: addToJobs
  })
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.tagSection}>
            <Ionicons name={category.icon} size={12} color={css.gray} />
            <Text style={styles.tag}>{category.name}</Text>
          </View>
        </View>
        <Text style={styles.price}>{budget}</Text>
      </View>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.bottomSection}>
        <Text style={styles.time}>{time}</Text>
        <Pressable
          onPress={() => {
            mutation.mutate({
              title,
              tag: {
                icon: category.icon,
                name: category.name
              },
              customer: 'Rogers',
              status: 'Great',
              description,
              budget,
              time: ''
            })
          }}
        >
          <Text style={styles.button}>Accept Task</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  bottomSection: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  button: {
    color: css.cream,
    backgroundColor: css.blue,
    padding: 10,
    paddingHorizontal: 15,
    borderRadius: 30,
    height: 38
  },
  container: {
    backgroundColor: css.cream,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderColor: css.blue,
    padding: 10,
    marginBottom: 20,
    boxShadow: '2px 4px 6px rgba(0, 0, 0, 0.3)'
  },
  description: {
    fontSize: 16,
    color: css.gray,
    marginVertical: 15
  },
  price: {
    color: css.cream,
    backgroundColor: css.blue,
    padding: 10,
    borderRadius: 30,
    height: 38
  },
  tag: {
    color: css.blue,
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600'
  },
  tagSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: css.hazel,
    padding: 5,
    borderRadius: 18,
    width: 100,
    opacity: 0.8,
    justifyContent: 'center'
  },
  time: {
    color: css.lightgray,
  },
  title: {
    textAlign: 'left',
    fontWeight: '600',
    color: '#000',
    fontSize: 20,
    marginBottom: 5
  },
  titleSection: {
    flex: 1,
    flexDirection: 'column'
  },
  topSection: {
    flex: 1,
    flexDirection: 'row'
  }
})

export default TaskCard