import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native'
import React from 'react'
import ProfileCard from '../components/Profile/ProfileCard'
import Reviews from '../components/Profile/Reviews'

const Profile = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <ProfileCard />
      <Reviews />
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fffdd0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  }

})

export default Profile