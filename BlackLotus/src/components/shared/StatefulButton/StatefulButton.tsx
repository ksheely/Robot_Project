import "./StatefulButton.css";
import { useState, useEffect } from "react";
import Button from "../Button"

const StatefulButton = ({ ...props }) => {
    return (
        <Button {...props} />
    )
}



export default StatefulButton