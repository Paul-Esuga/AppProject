import { View, Text } from 'react-native'
import React from 'react'

const ProfileCard = () => {
  const specialties = ['Plumbing', 'Electrical', 'Delivery', 'Assembly']
  return (
    <View>
      <View>
        <View>
          <Text>JD</Text>
        </View>
        <View>
          <Text>John Doe</Text>
          <Text>Handyman & Delivery</Text>
          <Text>4.8</Text>
        </View>
      </View>
      <View>
        <Text>Specialties</Text>
      </View>
    </View>
  )
}

export default ProfileCard