import React, { SetStateAction } from "react"
import KeyValueContainer from "./RequestHelpers";


interface HeadersContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const HeadersContainer: React.FC<HeadersContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    return(
        <>
            <KeyValueContainer 
                requestTabs={requestTabs}
                setRequestTabs={setRequestTabs}
                selectedRequest={selectedRequest}
                requestSection="headers"
            />
        </>
    )
}
export default HeadersContainer