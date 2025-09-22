import { View, Text, StyleSheet, ScrollView, Image, Pressable, TextInput, KeyboardAvoidingView } from 'react-native'
import React, { useState } from 'react'
import { useAuthenticationStore } from '../static/store'

const SignUp = ({ navigation }: any) => {
  const { email, setEmail, password, setPassword } = useAuthenticationStore()

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ justifyContent: 'center' }}
      keyboardDismissMode='interactive'
    >
      <View style={{ paddingTop: 60 }}>
        <View style={{ marginBottom: 50 }}>
          <Image source={require('../../assets/logo1.png')} style={styles.image} />
          <Text style={styles.textHeading}>
            <Text style={{ color: '#0c1355' }}>Task</Text>
            <Text style={{ color: '#af9952' }}>Market</Text>
          </Text>
          <Text style={styles.textSubHeading}>Everything at your fingertips</Text>
        </View>

        <View style={styles.roleContainer}>
          <Pressable style={styles.role}>
            <Image source={require('../../assets/customer-icon.png')} style={styles.icon} />
            <Text style={styles.roleText}>Customer</Text>
            <Text style={styles.roleSubText}>Post tasks</Text>
          </Pressable>
          <Pressable style={styles.role}>
            <Image source={require('../../assets/worker-icon.png')} style={styles.icon} />
            <Text style={styles.roleText}>Worker</Text>
            <Text style={styles.roleSubText}>Complete tasks</Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView style={styles.inputSection} behavior='padding'>
          <View style={{ marginBottom: 20 }}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              placeholder='your@email.com'
              style={styles.input}
              value={email}
              onChangeText={(e) => { setEmail(e) }}
            />
          </View>
          <View style={{ marginBottom: 20 }}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              secureTextEntry={true}
              style={styles.input}
              value={password}
              onChangeText={(e) => { setPassword(e) }}
            />
          </View>
        </KeyboardAvoidingView>

        <Pressable
          onPress={() => { navigation.navigate('Home') }}
          style={styles.buttonLogin}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </Pressable>
        <Pressable
          onPress={() => { navigation.navigate('Home') }}
          style={styles.buttonCreate}
        >
          <Text style={[styles.buttonText, { color: '#6f4028' }]}>Create Account</Text>
        </Pressable>

      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  buttonCreate: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignContent: 'center',
    backgroundColor: 'transparent',
    borderColor: '#6f4028',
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
    backgroundColor: '#6f4028',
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
    color: '#fff',
    textAlign: 'center'
  },
  container: {
    flex: 1,
    backgroundColor: '#fffdd0',
    // alignItems: 'center',
    // justifyContent: 'center',
    padding: 15
  },
  icon: {
    width: 50,
    height: 50,
    alignSelf: 'center'
  },
  image: {
    width: 80,
    height: 80,
    alignSelf: 'center'
  },
  input: {
    padding: 10,
    color: '#333333',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#888888'
  },
  inputSection: {
    marginBottom: 20,
    alignContent: 'flex-start',
    paddingHorizontal: 10
  },
  inputLabel: {
    fontSize: 16,
    textAlign: 'left',
    marginBottom: 10,
    fontWeight: '500'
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
  textHeading: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center'
  },
  textSubHeading: {
    fontWeight: '500',
    fontSize: 12,
    color: '#6f4028',
    textAlign: 'center'
  }

})

export default SignUp