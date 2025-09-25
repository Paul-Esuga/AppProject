import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { useNewTaskStore } from '../../static/store'
import { categories } from '../../static/taskList'
import { Ionicons } from '@expo/vector-icons'
import css from '../../static/colors'
import { QueryClient, useMutation } from '@tanstack/react-query'
import { postTasks } from '../../api/api'
import { naviType } from '../Navigation'

const TaskForm = ({ navigation }: naviType) => {
  const queryClient = new QueryClient()
  const { showCategory, setShowCategory, task, setTaskTitle, setTaskCategory, setTaskDescription, setTaskBudget } = useNewTaskStore()

  const { data, error, isSuccess, isPending, isError, mutate } = useMutation({
    mutationKey: ['tasks'],
    mutationFn: postTasks,
    onSuccess: () => {
      console.log('it all worked')
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
    onError: () => {
      console.log('bad man')
    },
    gcTime: 1000,

  })

  const full = Object.values(task).some(val => val === undefined)

  return (
    <ScrollView keyboardDismissMode='interactive' style={styles.container}>
      <KeyboardAvoidingView behavior='padding'>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Task Title</Text>
          <TextInput
            value={task.title}
            onChangeText={(e) => {
              setTaskTitle(e)
            }}
            placeholder={'What needs to be done'}
            style={styles.inputField}
          />
        </View>

        <View style={styles.inputSection}>
          <View style={styles.categoryMenu}>
            <Pressable style={styles.categoryField}
              onPress={() => {
                setShowCategory(!showCategory)
              }}
            >
              {task.category.icon != 'alert' && <Ionicons name={task.category.icon} size={14} color={css.blue} />}
              <Text style={{ marginLeft: 10 }}>{task.category.name}</Text>
              <Ionicons name='chevron-down' size={14} color={'black'} style={styles.arrow} />
            </Pressable>
            <View>
              {showCategory && categories.map((cat, index) =>
                <Pressable key={index}
                  onPress={() => {
                    setTaskCategory(cat)
                    setShowCategory(false)
                  }}
                  style={[styles.categoryField, { backgroundColor: cat.name == task.category.name ? css.hazel : css.white }]}
                >
                  {cat.icon && <Ionicons name={cat.icon} size={14} color={css.blue} />}
                  <Text style={{ marginLeft: 10 }}>{cat.name}</Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>

        <View style={styles.inputSection}>
          <TextInput
            value={task.description}
            onChangeText={(e) => {
              setTaskDescription(e)
            }}
            inputMode='text'
            multiline={true}
            numberOfLines={4}
            placeholder='Describe the task in detail'
            style={styles.inputField}
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Budget</Text>
          <TextInput
            value={task.budget}
            onChangeText={(e) => {
              setTaskBudget(e)
            }}
            placeholder={'What needs to be done'}
            style={styles.inputField}
          />
        </View>

      </KeyboardAvoidingView>

      <Pressable onPress={() => {
        mutate({
          title: task.title,
          category: task.category,
          description: task.description,
          budget: task.budget
        })
        navigation.navigate('Tasks')
      }}
        style={styles.button}
        disabled={task.title === '' || task.description === '' || task.budget === '' || task.category.icon === 'alert'}
      // disabled={true}
      >
        <Text style={styles.buttonText}>Post Task</Text>
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  arrow: {
    position: 'absolute',
    right: 20
  },
  button: {
    width: '100%',
    backgroundColor: css.brown,
    padding: 12,
    borderRadius: 10,
    marginTop: 30
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
    color: css.cream,
    textAlign: 'center'
  },
  categoryField: {
    backgroundColor: css.white,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: css.black,
    borderRadius: 2
  },
  categoryMenu: {
    borderRadius: 50,
    zIndex: 10
  },
  container: {
    flex: 1,
    backgroundColor: css.cream,
    padding: 10,
    width: '100%'
  },
  inputField: {
    borderWidth: 1,
    borderColor: css.lightgray,
    borderRadius: 10,
    width: '100%',
    backgroundColor: css.hazel,
    color: css.gray,
    padding: 10
  },
  inputLabel: {
    fontSize: 16,
    color: css.black,
    textAlign: 'left',
    marginBottom: 6,
    fontWeight: '600'
  },
  inputSection: {
    marginBottom: 20
  }
})

export default TaskForm