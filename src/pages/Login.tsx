import { View, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useAuthenticationStore } from '../static/store'
import css from '../static/colors'

// components
import Banner from '../components/Login/Banner'
import AccountType from '../components/Login/AccountType'
import LoginForm from '../components/Login/LoginForm'
import SignInButtons from '../components/Login/SignInButtons'
import { useFocusEffect } from '@react-navigation/native'

type naviType = {
  navigation: any
}

const Login = ({ navigation }: naviType) => {
  const { invalid, setInvalid, setPassword, setPasswordCheck, setName, setEmail } = useAuthenticationStore()

  const clear = () => {
    setPassword('');
    setEmail('');
    setName('');
    setPasswordCheck('');
  }

  useFocusEffect(useCallback(() => {
    console.log('no')
    clear()
    console.log('no2')
  }, []))


  useEffect(() => {
    let x = setTimeout(() => {
      setInvalid(false)
    }, 3000);
    return () => clearTimeout(x)
  }, [invalid])

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ justifyContent: 'center' }}
      keyboardDismissMode='interactive'
      bounces={false}
    >
      <View style={{ paddingTop: 60 }}>
        <Banner />
        <AccountType />
        <LoginForm />
        <SignInButtons navigation={navigation} />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: css.cream,
    padding: 15
  }
})

export default Login