import { View, Text } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import css from '../../static/colors'

// type ratingType = 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5

const Stars = ({ num }: { num: number }) => {
  let starArray = Number.isInteger(num) ? new Array(num) : new Array(Math.floor(num))
  let starOutline = Number.isInteger(num) ? new Array(5 - num) : new Array(5 - Math.ceil(num))
  for (let i = 0; i < Math.floor(num); i++) {
    starArray[i] = "star";
  }
  for (let i = 0; i < (5 - Math.ceil(num)); i++) {
    starOutline[i] = "star-outline";
  }
  return (
    <View style={{ backgroundColor: css.cream, flexDirection: 'row' }}>
      {starArray.map((star, key) =>
        <Ionicons key={key} name={star} color={'gold'} size={14} />
      )}
      {
        !Number.isInteger(num) && <Ionicons name='star-half' color={'gold'} size={14} />
      }
      {starOutline.map((star, key) =>
        <Ionicons key={key} name={star} color={'gold'} size={14} />
      )}
    </View>
  )
}

export default Stars