import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/types";
import {useAuth} from "@/context/AuthProvider";
import { Text, View} from "react-native";


type UserProfileProps = NativeStackScreenProps<RootStackParamList, 'UserProfile'>

export const UserProfile = ({navigation}: UserProfileProps) => {

    const {user,authToken} = useAuth()

    return(
        <View style={{width: "100%", height: "100%", alignItems: 'center'}}>
            <Text style={{marginTop: 300}}>Name: {user?.firstName} {user?.lastName}</Text>
            <Text style={{marginTop: 10}}>Email: {user?.email}</Text>
            <Text style={{marginTop: 10}}>{authToken}</Text>
        </View>
    )
}