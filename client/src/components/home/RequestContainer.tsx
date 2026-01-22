import TitleContainer from "./TitleContainer"
import React, { SetStateAction } from "react"
import UrlBar from "./UrlBar"

interface RequestTabType {
    id: string,
    method: string,
    name?: string,
}

interface RequestContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}
const RequestContainer: React.FC<RequestContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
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
                </div>
            </section>
        </>
    )
}

export default RequestContainer