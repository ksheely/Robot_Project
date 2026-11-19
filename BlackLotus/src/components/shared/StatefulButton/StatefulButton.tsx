import "./StatefulButton.css";
import { useState, useEffect } from "react";
import Button from "../Button"



const StatefulButton = ({ ...props }) => {
    const {
        height = "50px",
        padding = "10px", 
        width = "150px", 
        text, 
        textColor, 
        background, 
        callback = () => {},
        disabled = false,
        fetching = false,
    } = props;

    const [isDisabled, setIsDisabled] = useState(disabled);
    const [isFetching, setIsFetching] = useState(fetching);

    useEffect(() => {
        setIsDisabled(disabled);
    }, [disabled]);

    useEffect(() => {
        if (isFetching) {
            setIsDisabled(true);
        } 
    }, [isFetching]);

    const clickHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
        console.log("StatefulButton clicked")
        callback(event)
        setIsFetching(true);
    }
    return (
        <Button text={text} callback={clickHandler} background={background} textColor={textColor} isDisabled={isDisabled} />
    )
}
  



export default StatefulButton