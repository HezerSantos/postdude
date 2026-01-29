import React, { SetStateAction, useState } from "react"
import JSONContainer from "./JSONContainer"

interface ResponseContainerProps {
    selectedRequest: string,
    requestTabs: Map<string, RequestTabType>
}

interface ResponseNavigationProps {
    selectedResponseContainer: "data" | "headers" | "cookies",
    setSelectedResponseContainer: React.Dispatch<SetStateAction<"data" | "headers" | "cookies">>,
    status: number | undefined
}
const ResponseNavigation: React.FC<ResponseNavigationProps> = ({selectedResponseContainer, setSelectedResponseContainer, status}) => {
    return(
        <>
            <nav className="response-navigation">
                <button 
                    className={`${selectedResponseContainer === "data"? "selected-container" : ""}`}
                    onClick={() => setSelectedResponseContainer("data")}
                >
                    Data
                </button>
                <button 
                    className={`${selectedResponseContainer === "headers"? "selected-container" : ""}`}
                    onClick={() => setSelectedResponseContainer("headers")}
                >
                    Headers
                </button>
                <button 
                    className={`${selectedResponseContainer === "cookies"? "selected-container" : ""}`}
                    onClick={() => setSelectedResponseContainer("cookies")}
                >
                    Cookies
                </button>
                {status && <p>Status: {status}</p>}
            </nav>
        </>
    )
}

interface BaseContainerDataProps {
    rowKey: string,
    rowValue: string,
    className?: string
}

const BaseReponseContainerRow: React.FC<BaseContainerDataProps> = ({rowKey, rowValue, className}) => {
    return(
        <>
            <div className={`response-table-row ${className}`}>
                <p>{rowKey}</p>
                <p>{rowValue}</p>
            </div>
        </>
    )
}

interface BaseResponseContainerProps {
    responseData: Record<string, any> | undefined
}
const BaseResponseContainer: React.FC<BaseResponseContainerProps> = ({responseData}) => {
    return(
        <>
            <div className="response-table">
                <BaseReponseContainerRow  rowKey="Keys" rowValue="Values"/>
                {responseData && (
                    Object.entries(responseData)?.map(([key, value], i) => {
                        return(
                            <BaseReponseContainerRow key={i} rowKey={key} rowValue={value} className="basic"/>
                        )
                    })
                )}
            </div>
        </>
    )
}
const ResponseContainer: React.FC<ResponseContainerProps> = ({selectedRequest, requestTabs}) => {
    const [ selectedResponseContainer, setSelectedResponseContainer ] = useState<"data" | "headers" | "cookies">("data")
    const selectedRequesteData = requestTabs.get(selectedRequest)
    return(
        <>
            <section className="page-section">
                <div className="response-container page-section__child">
                    <ResponseNavigation 
                        selectedResponseContainer={selectedResponseContainer}
                        setSelectedResponseContainer={setSelectedResponseContainer}
                        status={selectedRequesteData?.response?.statusCode}
                    />
                    {selectedResponseContainer === "data" && (
                        <JSONContainer json={selectedRequesteData?.response?.requestBody}/>
                    )}
                    {selectedResponseContainer === "headers" && (
                        <BaseResponseContainer responseData={selectedRequesteData?.response?.headers}/>
                    )}
                    {selectedResponseContainer === "cookies" && (
                        <BaseResponseContainer responseData={selectedRequesteData?.response?.cookies}/>
                    )}
                </div>
            </section>
        </>
    )
}
export default ResponseContainer