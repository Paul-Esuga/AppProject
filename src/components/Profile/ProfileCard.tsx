import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import css from '../../static/colors'
import Stars from './Stars'

const ProfileCard = () => {
  const specialties = ['Plumbing', 'Electrical', 'Delivery', 'Assembly']
  const stats = [
    {
      number: 127,
      value: 'COMPLETED'
    },
    {
      number: 98,
      value: 'SUCCESS RATE'
    },
    {
      number: 2340,
      value: 'EARNED'
    }
  ]
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.profile}>
          <Text style={styles.profileText}>JD</Text>
        </View>
        <View>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.job}>Handyman & Delivery</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Stars num={3.6} />
            <Text style={{ marginLeft: 6 }}>4.8</Text>
          </View>
        </View>
      </View>
      <View style={styles.stats}>
        {stats.map((stat, key) =>
          <View key={key}>
            <Text style={styles.statNumber}>
              {key == 2 && '$'}{stat.number.toString()}{key == 1 && '%'}
            </Text>
            <Text style={styles.statValue}>{stat.value}</Text>
          </View>
        )}
      </View>
      <View>
        <Text style={styles.specialty}>Specialties</Text>
        <View style={styles.specialties}>
          {specialties.map((spec, key) =>
            <Text key={key} style={styles.specialtyText}>{spec}</Text>
          )}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: css.cream,
    borderRadius: 10,
    padding: 10,
    paddingTop: 20,
    paddingBottom: 15,
    marginBottom: 20,
    boxShadow: '2px 4px 6px rgba(0, 0, 0, 0.3)',
    width: '100%',
    height: '42%',
    marginTop: 2
  },
  job: {
    color: css.blue,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'left'
  },
  name: {
    fontWeight: '700',
    fontSize: 16,
    color: css.black,
    textAlign: 'left'
  },
  profile: {
    backgroundColor: css.blue,
    borderRadius: 30,
    height: 60,
    width: 60,
    justifyContent: 'center',
    marginRight: 10,
    marginBottom: 18
  },
  profileText: {
    color: css.cream,
    borderRadius: 30,
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '600',
    alignSelf: 'center'
  },
  specialties: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  specialty: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'left',
    color: css.black,
    marginTop: 6
  },
  specialtyText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: css.black,
    backgroundColor: css.hazel,
    padding: 10,
    borderRadius: 20,
    marginHorizontal: 10,
    marginVertical: 8
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '600',
    color: css.deepblack,
    textAlign: 'center'
  },
  statValue: {
    fontSize: 14,
    fontWeight: '500',
    color: css.lightgray,
    textAlign: 'center'
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
    paddingHorizontal: 8
  },
  topSection: {
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start'
  }
})

export default ProfileCard