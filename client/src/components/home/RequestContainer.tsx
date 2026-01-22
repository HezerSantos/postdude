import TitleContainer from "./TitleContainer"
import React, { SetStateAction, useState } from "react"
import UrlBar from "./UrlBar"
import RequestNavigation from "./RequestNavigation"
import ParamsContainer from "./ParamsContainer"

interface RequestTabType {
    id: string,
    method: string,
    params: {key: string | null, value: string | null}[]
    name?: string,
}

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
                    <ParamsContainer 
                        requestTabs={requestTabs}
                        selectedRequest={selectedRequest}
                        setRequestTabs={setRequestTabs}
                    />
                </div>
            </section>
        </>
    )
}

export default RequestContainer