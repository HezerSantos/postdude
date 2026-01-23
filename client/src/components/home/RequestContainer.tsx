import TitleContainer from "./TitleContainer"
import React, { SetStateAction, useState } from "react"
import UrlBar from "./UrlBar"
import RequestNavigation from "./RequestNavigation"
import ParamsContainer from "./ParamsContainer"
import HeadersContainer from "./HeadersContainer"
import BodyContainer from "./BodyContainer"

interface RequestContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}
const RequestContainer: React.FC<RequestContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    const [ selectedContainer, setSelectedContainer ] = useState("params")
    return(
        <>
            <section className="page-section">
                <div className="page-section__child request-container">
                    <TitleContainer 
                        requestTabs={requestTabs}
                        selectedRequest={selectedRequest}
                        setRequestTabs={setRequestTabs}
                    />
                    <UrlBar 
                        requestTabs={requestTabs}
                        selectedRequest={selectedRequest}
                        setRequestTabs={setRequestTabs}
                    />
                    <RequestNavigation 
                        selectedRequestContainer={selectedContainer}
                        setSelectedRequestContainer={setSelectedContainer}
                    />
                    {selectedContainer === "params" && (
                        <ParamsContainer 
                            requestTabs={requestTabs}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                        />
                    )}
                    {selectedContainer === "headers" && (
                        <HeadersContainer 
                            requestTabs={requestTabs}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                        />
                    )}
                {selectedContainer === "body" && (
                        <BodyContainer 
                            requestTabs={requestTabs}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                        />
                    )}
                </div>
            </section>
        </>
    )
}

export default RequestContainer