import React, { SetStateAction } from "react"

interface RequestNavigationProps {
    selectedRequestContainer: string,
    setSelectedRequestContainer: React.Dispatch<SetStateAction<string>>
}

const RequestNavigation: React.FC<RequestNavigationProps> = ({selectedRequestContainer, setSelectedRequestContainer}) => {
    return(
        <>
            <nav className="request-navigation">
                <button 
                    className={`${selectedRequestContainer === "params"? "selected-container" : ""}`}
                    onClick={() => setSelectedRequestContainer("params")}
                >
                    Params
                </button>
                <button 
                    className={`${selectedRequestContainer === "headers"? "selected-container" : ""}`}
                    onClick={() => setSelectedRequestContainer("headers")}
                >
                    Headers
                </button>
                <button 
                    className={`${selectedRequestContainer === "body"? "selected-container" : ""}`}
                    onClick={() => setSelectedRequestContainer("body")}
                >
                    Body
                </button>
            </nav>
        </>
    )
}

export default RequestNavigation