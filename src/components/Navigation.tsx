// Navigation types
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Pages 
import Welcome from '../pages/Welcome';
import EditTask from '../pages/EditTask';
import Onboard from '../pages/Onboard';
import Tasks from '../pages/Tasks';
import MyJobs from '../pages/MyJobs';
import Profile from '../pages/Profile';
import { Ionicons } from '@expo/vector-icons';
import NewTask from '../pages/NewTask';
import Messages from '../pages/Messages';
import Login from '../pages/Login';
import SignUp from '../pages/CreateAccount';
import CreateAccount from '../pages/CreateAccount';


const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

type Icons = "person" | 'person-outline' | "menu" | "menu-outline" | "home" | "home-outline" | 'chatbox' | 'chatbox-outline'

export type naviType = {
  navigation: any
}

const TaskStack = () => {
  return (
    <Stack.Navigator
      initialRouteName='Tasks'
    >
      <Stack.Screen name="Tasks" component={Tasks} options={{ headerShown: false }} />
      <Stack.Screen name="NewTask" component={NewTask} options={{ headerShown: false }} />
    </Stack.Navigator>
  )
}

const HomeTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName='Tasks Section'
      screenOptions={({ route }) => ({
        tabBarInactiveTintColor: '#0c1355',
        tabBarActiveTintColor: '#6f4028',
        tabBarStyle: {
          backgroundColor: '#fffdd0'
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: Icons = "home";
          if (route.name === 'Tasks Section') {
            iconName = focused ? 'home' : 'home-outline'
          } else if (route.name === 'MyJobs') {
            iconName = focused ? 'menu' : 'menu-outline'
          } else if (route.name === 'Messages') {
            iconName = focused ? 'chatbox' : 'chatbox-outline'
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline'
          }
          return <Ionicons name={iconName} size={size} color={color} />
        },
      })}
    >
      <Tab.Screen name="Tasks Section" component={TaskStack} options={{ headerShown: false }} />
      <Tab.Screen name="MyJobs" component={MyJobs} options={{ headerShown: false }} />
      <Tab.Screen name="Messages" component={Messages} options={{ headerShown: false }} />
      <Tab.Screen name="Profile" component={Profile} options={{ headerShown: false }} />
    </Tab.Navigator>
  )
}

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName='Onboard'
      screenOptions={{
        headerStyle: { backgroundColor: '#fffdd0' },
      }}
    >
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen name="EditTask" component={EditTask} />
      <Stack.Screen name="Onboard" component={Onboard} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
      <Stack.Screen name="CreateAccount" component={CreateAccount} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={HomeTabs} options={{ headerShown: false }} />
    </Stack.Navigator>
  )
}

export default RootNavigator
