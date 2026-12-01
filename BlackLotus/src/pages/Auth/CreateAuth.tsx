
import Button from "../../components/shared/Button"
import Input from "../../components/shared/Input"
import { Link } from "wouter"
import { useState } from "react"
import logo from "../../assets/mnsu-logo.png"
import "../Login/Login.css"

const CreateAuth = () => {
    const [notice, setNotice] = useState("")

    const submitHandler = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setNotice("Account registration is not yet connected to the backend.")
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
                    <h1>Create your account</h1>
                    <p>Connect with your campus community.</p>
                </div>

                <form
                    name="account"
                    className="rb-login-form"
                    onSubmit={submitHandler}
                >
                    <Input
                        id="full-name"
                        label="Full Name"
                        placeholder="Jane Doe"
                    />

                    <Input
                        id="email-address"
                        label="Email Address"
                        placeholder="jane.doe@mnsu.edu"
                        type="email"
                    />

                    <Input
                        id="password"
                        label="Password"
                        type="password"
                    />

                    <p className="rb-login-notice">
                        Registration is currently under development.
                        Please use sample information only.
                    </p>

                    <Button
                        className="rb-login-submit"
                        text="Create Account"
                        type="submit"
                    />

                    {notice && (
                        <p className="rb-login-notice" role="status">
                            {notice}
                        </p>
                    )}
                </form>

                <div className="rb-login-divider">
                    <span />
                    <p>Already have an account?</p>
                    <span />
                </div>

                <Link href="/Login" className="rb-create-account">
                    Sign In
                </Link>

                <Link href="/Home" className="rb-back-home">
                    ← Back to homepage
                </Link>

            </div>

            <footer className="rb-login-footer">
                Minnesota State University, Mankato
            </footer>
        </main>
    )
}

export default CreateAuth
