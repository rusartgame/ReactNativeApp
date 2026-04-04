import {Routes} from "@/routes/Routes";
import {AuthProvider} from "@/context/AuthProvider";

export default function RootLayout() {
  return(
      <AuthProvider>
          <Routes/>
      </AuthProvider>
  );
}
