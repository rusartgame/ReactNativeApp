import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/types";
import {AuthScreen} from "@/screens/AuthScreen";
import {useAuth} from "@/context/AuthProvider";
import {UserProfile} from "@/screens/UserProfile";
import {Text, TouchableOpacity} from "react-native";

const AuthStack = createNativeStackNavigator<RootStackParamList>()
const AppStack = createNativeStackNavigator<RootStackParamList>()

const UnauthenticatedStack = () => (
    <AuthStack.Navigator initialRouteName={"Authorization Screen"}>
        <AuthStack.Screen name={"Authorization Screen"} component={AuthScreen}/>
    </AuthStack.Navigator>
)

const AuthenticatedStack = () => {
    const {logout} = useAuth();

    return(
            <AppStack.Navigator initialRouteName={"UserProfile"}>
                <AppStack.Screen name={"UserProfile"}
                                 component={UserProfile}
                                 options={{
                                     title: "Profile",
                                     headerRight: () => (
                                         <TouchableOpacity onPress={logout}
                                                           style={{marginRight: 4,paddingHorizontal: 12,paddingVertical: 6,backgroundColor: 'rgb(16,24,108)',borderRadius: 8,}}>
                                             <Text style={{color: '#fff',fontWeight: '600',fontSize: 14,}}>Logout</Text>
                                         </TouchableOpacity>
                                     ),
                                 }}
                />
            </AppStack.Navigator>
        )

}

export const Routes = () => {
    const {authToken} = useAuth()
    console.log('Routes taken: ' + authToken)
    if (authToken == null){
        return <UnauthenticatedStack/>
    }
    else {
        return <AuthenticatedStack/>
    }
}