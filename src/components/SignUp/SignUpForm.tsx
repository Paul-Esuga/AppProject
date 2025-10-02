import { View, Text, KeyboardAvoidingView, TextInput, StyleSheet } from 'react-native'
import React from 'react'
import { useAuthenticationStore } from '../../static/store'
import css from '../../static/colors'

type signupType = {
  signup: boolean
}

const SignUpForm = () => {
  const { name, setName, email, setEmail, password, setPassword, passwordCheck, setPasswordCheck, canCreate } = useAuthenticationStore()
  const full = email && password && name && (password === passwordCheck)

  return (
    <KeyboardAvoidingView style={styles.inputSection} behavior='padding'>

      <View style={{ marginBottom: 20 }}>
        <Text style={styles.inputLabel}>First Name</Text>
        <TextInput
          placeholder='John Doe'
          style={styles.input}
          value={name}
          onChangeText={(e) => { setName(e) }}
        />
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text style={styles.inputLabel}>Email</Text>
        <TextInput
          placeholder='your@email.com'
          style={styles.input}
          value={email}
          onChangeText={(e) => { setEmail(e) }}
          keyboardType='email-address'
        />
      </View>
      <View style={{ marginBottom: 10 }}>
        <Text style={styles.inputLabel}>Password</Text>
        <TextInput
          secureTextEntry={true}
          style={styles.input}
          value={password}
          onChangeText={(e) => { setPassword(e) }}
        />
      </View>
      <View style={{ marginBottom: 10 }}>
        <Text style={styles.inputLabel}>Confirm Password</Text>
        <TextInput
          secureTextEntry={true}
          style={styles.input}
          value={passwordCheck}
          onChangeText={(e) => { setPasswordCheck(e) }}
        />
      </View>
      {!canCreate && <Text>Form not full</Text>}
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  input: {
    padding: 10,
    color: '#333333',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#888888'
  },
  inputSection: {
    marginBottom: 30,
    alignContent: 'flex-start',
    paddingHorizontal: 10
  },
  inputLabel: {
    fontSize: 16,
    textAlign: 'left',
    marginBottom: 10,
    fontWeight: '500'
  },
  invalidText: {
    color: css.redwine,
    textAlign: 'left',
    fontSize: 14,
    fontWeight: '500',
    paddingLeft: 5
  }

})

export default SignUpForm