import { Onboarding } from './screens/onboadring';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Splash } from './screens/Splash';
import Profile from './screens/Profile';
import ExploreScreen from './screens/List';
import CartScreen from './screens/Cart';
import Login from './screens/Sign';
import EnterPhone from './screens/Phone';
import OTP1 from './screens/Otp';
import Location1 from './screens/Location';
import Login12 from './screens/Login';
import Entypo from '@expo/vector-icons/Entypo';
import ProductDetail from './screens/Detail';
import ProductList from './screens/Productlist';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Explore from './screens/Sreach';
import Filter from './screens/Fillter';
import FavoriteScreen from './screens/FavoriteScreen';
import CheckoutScreen from './screens/Check';
import OrderSuccess from './screens/order';
import Account from './screens/Account';
import Signup from './screens/Register';
import TrackOrder1 from './screens/TrackOrder';
const Tab = createBottomTabNavigator();

export type RootStackParamList = { Splash: undefined;Onboard:undefined; Register:undefined;TrackOrder: undefined;Sign:undefined;Phone:undefined;OTP:undefined;Location:undefined;Log:undefined;Profile: undefined;Filter:undefined; OrderSuccess: undefined; Search:undefined;   ProductDetail: { product: any }; ProductList: { product: any };Checkout: undefined; };
export type CartStackParamList = {
  CartMain: undefined;
  Checkout: undefined;
  OrderSuccess: undefined;
  TrackOrder: undefined;
};
const Stack = createNativeStackNavigator<RootStackParamList>();
const ExploreStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator<CartStackParamList>();
function ExploreStackScreen() {
  return (
    <ExploreStack.Navigator screenOptions={{ headerShown: false }}>
      <ExploreStack.Screen name="ExploreMain" component={ExploreScreen} />
      <ExploreStack.Screen name="Search" component={Explore} />
      <ExploreStack.Screen name="Filter" component={Filter} />
    </ExploreStack.Navigator>
  );
}
function CartStackScreen() {
  return (
    <CartStack.Navigator screenOptions={{ headerShown: false }}>
      <CartStack.Screen name="CartMain" component={CartScreen} />
      <CartStack.Screen name="Checkout" component={CheckoutScreen} />
      <CartStack.Screen name="OrderSuccess" component={OrderSuccess} />
      <CartStack.Screen name="TrackOrder" component={TrackOrder1} />
    </CartStack.Navigator>
  );
}
function HomeTabs() {
  return (
    
    <Tab.Navigator screenOptions={{ headerShown: false }}>

      <Tab.Screen
        name="Shop"
        component={Profile}
        options={{
          tabBarIcon: ({ color }) => (
            <AntDesign name="home" size={24} color={color} />
          ),
        }}
      />

    <Tab.Screen
  name="Explore"
  component={ExploreStackScreen}
  options={{
    tabBarIcon: ({ color }) => (
      <Entypo name="magnifying-glass" size={24} color={color} />
    ),
  }}
/>
     <Tab.Screen
  name="Cart"
  component={CartStackScreen}
  options={{
    tabBarIcon: ({ color }) => (
      <AntDesign name="shopping-cart" size={24} color={color} />
    ),
  }}
/>
<Tab.Screen
  name="Favorite"
  component={FavoriteScreen}
  options={{
    tabBarIcon: ({ color }) => (
      <MaterialIcons name="favorite-border" size={24} color={color} />
    ),
  }}
/>

      <Tab.Screen
        name="Account"
        component={Account}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account" size={24} color="black" />
          ),
        }}
      />

    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{ headerShown: false }}
        />
           <Stack.Screen
          name="Onboard"
          component={Onboarding}
          options={{ headerShown: false }}
        />
            <Stack.Screen
          name="Sign"
          component={Login}
          options={{ headerShown: false }}
        />
              <Stack.Screen
          name="Phone"
          component={EnterPhone}
          options={{ headerShown: false }}
        />
              <Stack.Screen
          name="OTP"
          component={OTP1}
          options={{ headerShown: false }}
        />
                <Stack.Screen
          name="Location"
          component={Location1}
          options={{ headerShown: false }}
        />
                  <Stack.Screen
          name="Log"
          component={Login12}
          options={{ headerShown: false }}
        />
                 <Stack.Screen
          name="Register"
          component={Signup}
          options={{ headerShown: false }}
        />
        
        <Stack.Screen
  name="ProductDetail"
  component={ProductDetail}
  options={{ headerShown: false }}
/>
        <Stack.Screen
  name="ProductList"
  component={ProductList}
  options={{ headerShown: false }}
/>
<Stack.Screen name="Search" component={Explore}  options={{ headerShown: false }} />
<Stack.Screen name="Filter" component={Filter}  options={{ headerShown: false }} />
<Stack.Screen name="Checkout" component={CheckoutScreen}   options={{
    headerShown: false,
    presentation: 'transparentModal', // 👈 QUAN TRỌNG
    animation: 'slide_from_bottom'
  }} />
  <Stack.Screen
  name="OrderSuccess"
  component={OrderSuccess}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="TrackOrder"
  component={TrackOrder1}
  options={{ headerShown: false }}
/>
        <Stack.Screen
          name="Profile"
          component={HomeTabs}
          options={{ headerShown: false }}
        />

     
        

      </Stack.Navigator>

    </NavigationContainer>
  );
}