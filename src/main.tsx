import "./styles/colors.css"
import "./styles/global.css"
import "./styles/utilities.css"
import App from "./App"
import { ThemeToggle } from "./modules/theme/ThemeToggle"
import { AppToaster } from "./modules/ui/app-toaster/AppToaster"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { ProfileProvider } from "./store/providers/ProfileProvider"
import { AuthProvider } from "./store/providers/AuthProvider"

createRoot(document.getElementById("root")!).render(
	<BrowserRouter>
		<AuthProvider>
			<AppToaster />
			<ProfileProvider>
				<App />
			</ProfileProvider>
			<ThemeToggle />
		</AuthProvider>
	</BrowserRouter>
)
