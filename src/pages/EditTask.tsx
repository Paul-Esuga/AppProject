import { View, Text, StyleSheet, Pressable, ScrollView, KeyboardAvoidingView, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import url from '../static/url'
import { useNavigation } from '@react-navigation/native'
import { ResponseType } from './Welcome'
import { StatusBar } from 'expo-status-bar'

type routeType = {
  navigation: any
  route: any
}

const EditTask = ({ navigation, route }: routeType) => {
  const origin: ResponseType = {
    id: 0,
    title: '',
    description: ''
  }
  // const navigation = useNavigation()
  const [currentTask, setCurrentTask] = useState<ResponseType>(origin)
  const { id } = route.params

  const handleSubmit = () => {
    const res = axios.put(`${url}/${id}`, { title: currentTask.title, description: currentTask.description }).then(res => console.log(res))
    navigation.navigate('Welcome')
  }

  useEffect(() => {
    try {
      const res = axios.get(`${url}/${id}`).then(res => setCurrentTask(res.data)).catch(err => console.log(err))
      console.log('time')
      // console.log(res)
      // setCurrentTask(res.data)
    } catch (error) {

    }
  }, [])

  return (
    <ScrollView style={styles.container} keyboardDismissMode='interactive'>
      <View >
        <View>
          <TextInput
            style={styles.input}
            value={currentTask?.title}
            placeholder='title'
            onChangeText={e => {
              setCurrentTask(prev => {
                return ({ ...prev, title: e })
              })
            }}
          />
          <TextInput
            style={styles.input}
            value={currentTask?.description}
            placeholder='description'
            onChangeText={e => {
              setCurrentTask(prev => {
                return ({ ...prev, description: e })
              })
            }}
          />
        </View>
        <Pressable style={styles.button}
          onPress={() => { handleSubmit() }}
        >
          <Text>Submit me</Text>
        </Pressable>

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
});

export default EditTask