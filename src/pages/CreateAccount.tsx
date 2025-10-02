import { View, StyleSheet, ScrollView, Text } from 'react-native'
import React, { useEffect } from 'react'
import { useAuthenticationStore } from '../static/store'
import css from '../static/colors'

// components
import AccountType from '../components/SignUp/AccountType'
import SignUpForm from '../components/SignUp/SignUpForm'
import SignUpButtons from '../components/SignUp/SignUpButtons'
import Banner from '../components/SignUp/Banner'

const CreateAccount = ({ navigation }: any) => {
  const { setPassword, setPasswordCheck, setName, setEmail, canCreate, setCanCreate, checkForm, name } = useAuthenticationStore()

  const full = name.length > 0

  const clear = () => {
    setPassword('');
    setEmail('');
    setName('');
    setPasswordCheck('');
  }

  useEffect(() => {
    clear()
  }, [])

  useEffect(() => {
    let formTime: NodeJS.Timeout;
    if (!canCreate) {
      formTime = setTimeout(() => {
        setCanCreate(true)
        console.log('done')
      }, 3000)
    }

    return () => clearTimeout(formTime)
  }, [canCreate])

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ justifyContent: 'center' }}
      keyboardDismissMode='interactive'
      bounces={false}
    >
      <View style={{ paddingTop: 60 }}>
        <Banner />
        <AccountType />
        <SignUpForm />
        <SignUpButtons navigation={navigation} />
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

export default CreateAccount