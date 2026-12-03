import Input from "../../components/shared/Input"
import RouteLink from "../../components/shared/RouteLink"
import { useForm } from 'react-hook-form'
import StatefulButton from "../shared/StatefulButton"
import { useCustomFetch } from "../../hooks"
import { useSetAtom } from "jotai"
import { currentUserAtom } from "../../data/atoms/currentUserAtom"
import { isUserLoggedInAtom } from "../../data/atoms/isUserLoggedIn"
import { useLocation } from "wouter"
import { useEffect } from "react"





const email = "email"
const password = "password"
const defaultValues = {email, password}
const LoginUser = () => {
     const url = `http://localhost:8000/login`;

        
    const {request, response, error} = useCustomFetch(url);
    const setCurrentUser = useSetAtom(currentUserAtom)
    const setIsUserLoggedIn = useSetAtom(isUserLoggedInAtom)
    const [ _ , navigate] = useLocation();


    const {
        setValue,
        getValues,
        formState: { errors, isDirty, isSubmitting, isValid },
        register,
        watch,
    } = useForm({ mode: 'onChange', defaultValues,})

    useEffect(() => {
        if (response) {
            setCurrentUser({
                id: response.id,
                name: response.name,
                email: response.email,
            })
            console.log("LoginUserContainer response: ", response);

            setIsUserLoggedIn(true)
            navigate('/')
        }
        if (error) {
            console.error("LoginUserContainer error: ", error);
        }
    }, [response, error]);
    

    const submitHandler = (event: any) => {
        console.log("form submitted", getValues());
        event.preventDefault();
        request.post({data: getValues()})
    }

    const inputHandler = (data:any) => {
        return setValue(data.id, data.value)
    }

    const watchAllFields = watch()

    return (
    <div className="bg-violet-200">

        <h1 className="p-8">
            Sign into your account
        </h1>

        <div className="p-12 shadow-md rounded-[4%] bg-violet-400">
            {watchAllFields && (
            <form name="account"className="flex flex-col gap-4" onSubmit={submitHandler}>
                <Input id={email} label="Email Address" placeholder="jane.doe@mnsu.edu" type="email" callback={inputHandler} register={register} validators={{ required: true }} />
                <div className="flex-col flex ">
                    <Input id={password} label="Password" type="password" callback={inputHandler} register={register} validators={{ required: true }} />
                    <div className="text-right" style={{width:"100%"}}>
                        <RouteLink text="forgot password?" href="/home" />
                    </div>
                </div>
                <StatefulButton className="bg-violet-200 w-full" text="Log In" type="submit" isDisabled={!isValid} />
            </form>)
    }
        </div>

    </div>

    )



}
export default LoginUser