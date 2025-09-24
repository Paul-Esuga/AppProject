import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native'
import React from 'react'
import ProfileCard from '../components/Profile/ProfileCard'
import Reviews from '../components/Profile/Reviews'
import Header from '../components/Header'
import css from '../static/colors'

const Profile = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Header title={'Profile'} />
      <ProfileCard />
      <Reviews />
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: css.cream,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingTop: 40
  }

})

export default Profile