import {Routes} from "@/routes/Routes";
import {AuthProvider} from "@/context/AuthProvider";

export default function Index() {
    return(
        <AuthProvider>
                <Routes/>
        </AuthProvider>
    )
}
