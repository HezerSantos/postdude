import React, { SetStateAction } from "react"
import KeyValueContainer from "./RequestHelpers";


interface BodyContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const BodyContainer: React.FC<BodyContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    return(
        <>
            <KeyValueContainer 
                requestTabs={requestTabs}
                setRequestTabs={setRequestTabs}
                selectedRequest={selectedRequest}
                requestSection="body"
            />
        </>
    )
}
export default BodyContainer