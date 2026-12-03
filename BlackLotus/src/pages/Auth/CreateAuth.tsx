import { useForm } from "react-hook-form"
import { useState } from "react"
import type { FormEvent } from "react"
import { Link } from "wouter"

import Button from "../../components/shared/Button"
import Input from "../../components/shared/Input"
import logo from "../../assets/mnsu-logo.png"
import "../Login/Login.css"

type AuthValues = {
    name: string
    email: string
    password: string
}

type CreateAuthProps = {
    callback?: (values: AuthValues) => void
}

const defaultValues: AuthValues = {
    name: "",
    email: "",
    password: "",
}

const CreateAuth = ({ callback }: CreateAuthProps) => {
    const [notice, setNotice] = useState("")

    const { setValue, getValues } = useForm<AuthValues>({
        mode: "onChange",
        defaultValues,
    })

    const submitHandler = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const values = getValues()

        if (!values.name.trim() ||
            !values.email.trim() ||
            !values.password) {
            setNotice("Please complete all fields.")
            return
        }

        if (callback) {
            setNotice("")
            callback(values)
        } else {
            setNotice("Account registration is not yet connected to the backend.")
        }
    }

    const inputHandler = (data: {
        id: string
        value: string
    }) => {
        if (
            data.id === "name" ||
            data.id === "email" ||
            data.id === "password"
        ) {
            setValue(data.id, data.value)
        }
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
                        id="name"
                        label="Full Name"
                        placeholder="Jane Doe"
                        callback={inputHandler}
                    />

                    <Input
                        id="email"
                        label="Email Address"
                        placeholder="jane.doe@mnsu.edu"
                        type="email"
                        callback={inputHandler}
                    />

                    <Input
                        id="password"
                        label="Password"
                        type="password"
                        callback={inputHandler}
                    />

                    {!callback && (
                        <p className="rb-login-notice">
                            Registration is currently under development.
                            Please use sample information only.
                        </p>
                    )}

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
