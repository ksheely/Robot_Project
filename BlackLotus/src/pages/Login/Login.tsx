
import "./Login.css"
import Button from "../../components/shared/Button"
import Input from "../../components/shared/Input"
import { useForm } from "react-hook-form"
import { Link } from "wouter"
import ApiTest from "../../components/containers/ApiTest"
import logo from "../../assets/mnsu-logo.png"

const emailAddress = "emailAddress"
const password = "password"
const defaultValues = { emailAddress, password }

const Login = () => {
    const { setValue, getValues } = useForm({
        mode: "onChange",
        defaultValues
    })

    const submitHandler = (event: any) => {
        event.preventDefault();
        // Authentication API integration is pending.
    }

    const inputHandler = (data: any) => {
        return setValue(data.id, data.value)
    }

    return (
        <main className="rb-login-page">

            <div hidden>
                <ApiTest />
            </div>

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

                <form
                    name="account"
                    className="rb-login-form"
                    onSubmit={submitHandler}
                >
                    <Input
                        id={emailAddress}
                        label="Email Address"
                        placeholder="jane.doe@mnsu.edu"
                        type="email"
                        callback={inputHandler}
                    />

                    <Input
                        id={password}
                        label="Password"
                        type="password"
                        callback={inputHandler}
                    />

                    <p className="rb-login-notice">
                        Authentication is currently under development.
                    </p>

                    <Button
                        className="rb-login-submit"
                        text="Sign In"
                        type="submit"
                    />
                </form>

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
