import { View, Text, Pressable, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import { login } from '../../api/api'
import { useAuthenticationStore } from '../../static/store'
import { naviType } from '../Navigation'
import css from '../../static/colors'

type signType = {
  navigation: any,
}

const SignInButtons = ({ navigation }: signType) => {
  const { name, email, password, passwordCheck, setInvalid, canCreate, setCanCreate, checkForm, setCheckForm } = useAuthenticationStore()

  const mutation = useMutation({
    // mutationKey: ['tasks'],
    mutationFn: login,
    onSuccess: () => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }]
      })
    },
    onError: () => {
      console.log('unseccessful')
      setInvalid(true)
    }
  })

  const full = name.length > 0



  return (
    <View>
      <Pressable
        onPress={() => {
          mutation.mutate({
            password,
            email
          })
          setInvalid(true)
        }}
        style={styles.buttonLogin}
      >
        <Text style={styles.buttonText}>Sign In</Text>
      </Pressable>

      <Pressable
        onPress={() => {
          // console.log('griwn')
          // navigation.pop()
          navigation.reset({
            index: 0,
            routes: [{ name: 'CreateAccount' }]
          })
          // console.log('hi')
          // setCheckForm(!checkForm)
        }}
        style={styles.buttonCreate}
      >
        <Text style={[styles.buttonText, { color: css.brown }]}>Create Account</Text>
      </Pressable>

    </View>
  )
}

const styles = StyleSheet.create({
  buttonCreate: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignContent: 'center',
    backgroundColor: 'transparent',
    borderColor: css.brown,
    borderWidth: 2,
    width: '90%',
    height: 50,
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'center',
    marginBottom: 20
  },
  buttonLogin: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignContent: 'center',
    backgroundColor: css.brown,
    width: '90%',
    height: 50,
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'center',
    marginBottom: 20
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
    color: css.white,
    textAlign: 'center'
  },
  loginText: {
    textAlign: 'center',
    marginBottom: 50,
    color: css.blue,
    fontWeight: '600'
  },
})


export default SignInButtons