import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/types";
import {Button, TextInput, View, Text} from "react-native";
import {useState} from "react";
import {useAuth} from "@/context/AuthProvider";

type AuthScreenProps = NativeStackScreenProps<RootStackParamList, "AuthScreen">

export const AuthScreen = ({navigation, route}:AuthScreenProps) => {

    const {login} = useAuth()
    const [username,setUsername] = useState("")
    const [password, setPassword] = useState('')

    const onLogin = async () => {
        console.log('login')
        login(username,password)
    }

    return(
        <View style={{width: "100%", height: "100%", alignItems: 'center'}}>
            <Text style={{marginTop: 300}}>Username</Text>
            <TextInput placeholder={"emilys"}
                       value={username}
                       onChangeText={(value) => setUsername(value)}
                       style={{marginTop: 10}}
            />
            <Text style={{marginTop: 10}}>Password</Text>
            <TextInput placeholder={"emilyspass"}
                       value={password}
                       onChangeText={(value) => setPassword(value)}
                       style={{marginTop: 10}}
            />
            <Button title={"Login"}
                    onPress={onLogin}
            />
        </View>
    )
}