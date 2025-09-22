import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, KeyboardAvoidingView } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import React, { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { useFocusEffect } from '@react-navigation/native'

export type ResponseType = {
  id: number,
  title: string,
  description: string
}

type nav = {
  navigation: any
}

const Welcome = ({ navigation }: nav) => {
  const origin = {
    id: 0,
    title: '',
    description: ''
  }
  const [users, setUsers] = useState<any[]>([])
  const [tasks, setTasks] = useState<any[]>([])
  const [newTask, setNewTask] = useState<ResponseType>(origin)
  const [submit, setSubmit] = useState(false)
  const [change, setChange] = useState(false)
  const [count, setCount] = useState(0)

  const details = [
    {
      placeholder: 'title',
      det: newTask?.title
    },
    {
      placeholder: 'description',
      det: newTask?.description
    }]

  // useEffect(() => {
  //   fetch('http://192.168.208.111:3000/api/tasks').then(res => res.json()).then(data => {
  //     setTasks(data)
  //   }).catch(err => {
  //     console.error(err)
  //   })
  // }, [])

  // const removeTask

  const handleSubmit = async () => {
    if (!newTask) {
      return
    };
    try {
      console.log('congrats')
      const res = await axios.post("http://192.168.208.111:3000/api/tasks", { title: newTask.title, description: newTask.description })
      setTasks(prev => [...prev, res.data])
      setNewTask(origin)
    } catch (error) {
      console.error(error)
    }

  }

  const handleDelete = async (id: number) => {
    try {
      const res = await axios.delete(`http://192.168.208.111:3000/api/tasks/${id}`)
      setTasks(res.data)
      // setNewTask(undefined)
    } catch (error) {
      console.error(error)
    }
  }

  useFocusEffect(
    useCallback(() => {
      const interval = setInterval(() => {
        setCount(prev => {
          console.log(prev)
          return prev + 1
        })

        fetch('http://192.168.208.111:3000/api/tasks').then(res => res.json()).then(data => {
          setTasks(data)
        }).catch(err => {
          console.error(err)
        })
      }, 10000)
      return () => clearInterval(interval)
    }, [])
  )

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCount(prev => {
  //       console.log(prev)
  //       return prev + 1
  //     })
  //   }, 1000)
  //   return () => clearInterval(interval)
  // }, [])

  // useEffect(() => {
  //   fetch
  // }, [submit])
  return (
    <ScrollView style={styles.container} keyboardDismissMode='interactive'>
      <View >
        {
          tasks.map(task =>
            <View key={task.id} style={styles.taskItem}>
              <View style={{ width: '40%' }}>
                <Text style={{ color: 'black', marginBottom: 10 }} >{task.title}</Text>
                <Text style={{ color: 'black' }}>{task.description}</Text>
              </View>
              <Pressable style={styles.buttonEdit}
                onPress={() => {
                  navigation.navigate('EditTask', {
                    id: task.id - 1
                  })
                }}
              ><Text>Edit Me</Text></Pressable>
              <Pressable style={styles.buttonDelete}
                onPress={() => {
                  handleDelete(task.id)
                }}
              ><Text>Delete me</Text></Pressable>
            </View>
          )
        }


        <KeyboardAvoidingView behavior='padding'>
          {
            details.map((det, key) =>
              <View key={key}>
                <TextInput
                  value={det.det}
                  placeholder={det.placeholder}
                  style={styles.input}
                  onChangeText={e => {
                    setNewTask(prev => {
                      return (key == 0 ? { ...prev, title: e, id: tasks.length + 1 } : { ...prev, description: e })
                    })
                  }} />
              </View>
            )
          }
        </KeyboardAvoidingView>


        {/* <TextInput
          value={newTask?.title}
          placeholder='title'
          style={{ borderWidth: 2, borderBlockColor: 'black' }}
          onChangeText={e => {
            setNewTask(prev => {
              return prev ? { ...prev, title: e } : {
                id: 1,
                title: '',
                description: ''
              }
            })
          }} />
        <TextInput
          value={newTask?.description}
          placeholder='description'
          style={{ borderWidth: 2, borderBlockColor: 'black' }}
          onChangeText={e => {
            setNewTask(prev => {
              return prev ? { ...prev, description: e } : {
                id: 1,
                title: '',
                description: ''
              }
            })
          }} /> */}

        <Pressable
          style={styles.button}
          onPress={() => {
            newTask ? (handleSubmit(), console.log(newTask)) : ''
          }}><Text>Hi submit me</Text></Pressable>
        <StatusBar style='dark' />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  button: {
    padding: 15,
    margin: 20,
    backgroundColor: '#91E623'
  },
  buttonDelete: {
    padding: 12,
    marginLeft: 20,
    backgroundColor: '#E88332',
    // width: 80,
    alignSelf: 'flex-end'
  },
  buttonEdit: {
    padding: 12,
    marginLeft: 20,
    backgroundColor: '#E8E322',
    // width: 80,
    alignSelf: 'flex-end',
    marginRight: 5
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
    padding: 15
  },
  input: {
    borderWidth: 2,
    borderBlockColor: 'black',
    padding: 10,
    marginBottom: 15
  },
  taskItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '95%',
    backgroundColor: '#E1EFE8',
    marginBottom: 40
    // flexWrap: 'wrap'
  }
});



export default Welcome