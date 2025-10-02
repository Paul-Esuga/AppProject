import { View, Text, StyleSheet, ScrollView, Image, Pressable, TextInput, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useAuthenticationStore } from '../../static/store'
import { useMutation } from '@tanstack/react-query'
import css from '../../static/colors'
import { Ionicons } from '@expo/vector-icons'

type accType = {
  icon: 'build' | 'person';
  iconAlt: 'build-outline' | 'person-outline';
  name: string;
  role: string;
}

type accPageType = {
  signup: boolean
}

const AccountType = () => {
  const { accountSelected, setAccountSelected, accountType, setAccountType } = useAuthenticationStore()
  const types: accType[] = [
    {
      icon: 'person',
      iconAlt: 'person-outline',
      name: 'Customer',
      role: 'Post tasks'
    },
    {
      icon: 'build',
      iconAlt: 'build-outline',
      name: 'Worker',
      role: 'Complete tasks'
    },
  ]

  return (

    <View>
      <Text style={styles.selectText}>Select account type: </Text>

      <View style={styles.roleContainer}>
        {types.map((type, key) =>
          <Pressable style={[styles.role, { backgroundColor: accountSelected == key ? css.brown : css.cream }]}
            key={key}
            onPress={() => {
              setAccountSelected(key)
              setAccountType(type.name)
            }}
          >
            <Ionicons name={accountSelected == key ? type.icon : type.iconAlt} size={45} color={accountSelected == key ? css.cream : css.black} style={styles.icon} />
            <Text style={[styles.roleText, { color: accountSelected == key ? css.cream : css.black }]}>{type.name}</Text>
            <Text style={[styles.roleSubText, { color: accountSelected == key ? css.cream : css.black }]}>{type.role}</Text>
          </Pressable>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  icon: {
    width: 50,
    height: 50,
    alignSelf: 'center'
  },
  role: {
    padding: 15,
    borderRadius: 10,
    width: 150,
    borderWidth: 2,
    borderColor: 'black',
    height: 130,
    justifyContent: 'center'
  },
  roleContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40
  },
  roleText: {
    fontSize: 16,
    textAlign: 'center'
  },
  roleSubText: {
    fontSize: 10,
    textAlign: 'center'
  },
  selectText: {
    fontSize: 16,
    textAlign: 'left',
    marginBottom: 10,
    fontWeight: '500',
    marginLeft: 10
  },
})

export default AccountType