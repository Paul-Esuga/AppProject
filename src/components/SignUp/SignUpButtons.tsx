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

const SignUpButtons = ({ navigation }: signType) => {
  const { name, email, password, passwordCheck, setInvalid, setCanCreate } = useAuthenticationStore()

  const full = name.length < 1 || email.length < 1 || password.length < 1 || passwordCheck != password

  const mutation = useMutation({
    mutationKey: ['tasks'],
    mutationFn: login,
    onSuccess: () => {
      navigation.navigate('Home')
    },
    onError: () => {
      setInvalid(true)
    }
  })

  const handleCreate = () => {
    if (full) {
      setCanCreate(false)
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }]
      })
    }

  }

  return (
    <View>
      <Pressable
        onPress={handleCreate}
        style={styles.buttonLogin}
      >
        <Text style={[styles.buttonText, { color: css.cream }]}>Create Account</Text>
      </Pressable>
      <Pressable onPress={() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }]
        })
      }}><Text style={styles.loginText}>Already signed up? Login here...</Text></Pressable>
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


export default SignUpButtons