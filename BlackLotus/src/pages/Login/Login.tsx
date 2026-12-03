import "./Login.css"
import { useCustomFetch } from "../../hooks"
import { useSetAtom } from "jotai"
import { currentUserAtom } from "../../data/atoms/currentUserAtom"
import { isUserLoggedInAtom } from "../../data/atoms/isUserLoggedIn"
import { Link, useLocation } from "wouter"
import { useEffect } from "react"
import LoginUser from "../../components/containers/LoginUser"
import logo from "../../assets/mnsu-logo.png"

const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:8000"
).replace(/\/+$/, "")

const Login = () => {
    const { request, response, error } = useCustomFetch(`${API_URL}/login`)
    const setCurrentUser = useSetAtom(currentUserAtom)
    const setIsUserLoggedIn = useSetAtom(isUserLoggedInAtom)
    const [, navigate] = useLocation()

    useEffect(() => {
        if (response) {
            setCurrentUser({
                id: response.id,
                name: response.name,
                email: response.email,
            })

            setIsUserLoggedIn(true)
            navigate("/")
        }

        if (error) {
            console.error("Login request failed")
        }
    }, [response, error, setCurrentUser, setIsUserLoggedIn, navigate])

    const LoginUserCallback = (formData: any) => {
        request.post({ data: formData })
    }

    return (
        <main className="rb-login-page">
            <div className="rb-login-card">

                <div className="rb-login-brand">
                    <img src={logo} alt="MNSU logo" />
                    <h2>Robobite</h2>
                    <p>Campus Messaging</p>
                </div>

                <div className="rb-login-heading">
                    <h1>Welcome back</h1>
                    <p>Sign in to your Robobite account.</p>
                </div>

                <LoginUser callback={LoginUserCallback} />

                {error && (
                    <p className="rb-login-notice" role="alert">
                        Unable to sign in. Please check your
                        credentials and try again.
                    </p>
                )}

                <div className="rb-login-divider">
                    <span />
                    <p>New to Robobite?</p>
                    <span />
                </div>

                <Link
                    href="/Create-Account"
                    className="rb-create-account"
                >
                    Create an account
                </Link>

                <Link
                    href="/Home"
                    className="rb-back-home"
                >
                    ← Back to homepage
                </Link>

            </div>

            <footer className="rb-login-footer">
                Minnesota State University, Mankato
            </footer>
        </main>
    )
}

export default Login
