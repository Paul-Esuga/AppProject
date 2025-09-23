import { View, Text, StyleSheet, FlatList } from 'react-native'
import React from 'react'
import css from '../../static/colors'
import reviews, { reviewType } from '../../static/reviews'
import Stars from './Stars'

type itemType = {
  item: reviewType
}

const RevCard = ({ rating, name, description }: reviewType) => {
  return (
    <View style={styles.review}>
      <View style={styles.ratingSection}>
        <Stars num={rating} />
        <Text style={styles.name}>{name}</Text>
      </View>
      <Text style={styles.description}>"{description}"</Text>
    </View>
  )
}

const Line = () => {
  return (
    <View style={styles.lineBreak}></View>
  )
}

const Reviews = () => {
  const renderItems = ({ item }: itemType) => <RevCard rating={item.rating} name={item.name} description={item.description} />
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Reviews</Text>
      <FlatList
        data={reviews}
        renderItem={renderItems}
        keyExtractor={(item: reviewType, index: number) => index.toString()}
        bounces={false}
        ItemSeparatorComponent={Line}
      ></FlatList>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: css.cream,
    borderRadius: 10,
    padding: 10,
    paddingTop: 20,
    paddingHorizontal: 15,
    marginBottom: 20,
    boxShadow: '2px 4px 6px rgba(0, 0, 0, 0.3)',
    width: '100%',
    height: '42%'
  },
  description: {
    color: css.gray,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'left'
  },
  lineBreak: {
    borderWidth: 1,
    borderColor: css.lightgray,
    marginVertical: 18
  },
  name: {
    fontWeight: '500',
    fontSize: 16,
    color: css.black,
    textAlign: 'left',
    marginLeft: 15
  },
  ratingSection: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignContent: 'center',
    alignItems: 'center',
    marginBottom: 8
  },
  review: {
    marginBottom: 2
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'left',
    color: css.black,
    marginTop: 6,
    marginBottom: 14
  },

})


export default Reviews