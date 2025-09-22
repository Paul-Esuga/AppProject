import { View, Text, StyleSheet, ScrollView, Image, Pressable, TextInput } from 'react-native'
import React from 'react'
import { useTaskStore } from '../../static/store'
import css from '../../static/colors'


const TaskSearch = () => {
  const { search, setSearch } = useTaskStore()

  return (
    <ScrollView keyboardDismissMode='interactive'
      contentContainerStyle={{ justifyContent: 'center', alignItems: 'center' }}
      alwaysBounceVertical={false}
      bounces={false}
      scrollEnabled={false}
    >
      <View style={styles.subContainer}>
        <View style={styles.searchContainer}>
          <View style={styles.taskHeader}>
            <Text style={styles.taskHeaderText}>Available Tasks</Text>
          </View>
          <TextInput
            placeholder='Search tasks...'
            style={styles.searchInput}
            value={search}
            onChangeText={(e) => setSearch(e)}
          />
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fffdd0',
    padding: 15,
    paddingTop: 50,
  },
  searchContainer: {
    width: '100%',
    marginBottom: 15
  },
  searchInput: {
    width: '100%',
    height: 40,
    backgroundColor: '#d9d1a4',
    color: '#000',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: css.blue,
    alignSelf: 'center',
    padding: 20,
    fontSize: 16,
    fontWeight: '500'
  },
  subContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 150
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

export default TaskSearch