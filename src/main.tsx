import "./app/styles/colors.css"
import "./app/styles/global.css"
import "./app/styles/utilities.css"
import App from "./app/App"
import { ThemeToggle } from "./app/theme/ThemeToggle"
import { AppToaster } from "./shared/ui/AppToaster/AppToaster"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { ProfileProvider } from "./app/providers/ProfileProvider"
import { AuthProvider } from "./app/providers/AuthProvider"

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
