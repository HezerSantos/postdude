import React, { SetStateAction } from "react"
import KeyValueContainer from "./RequestHelpers";


interface ParamsContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const ParamsContainer: React.FC<ParamsContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    return(
        <>
            <KeyValueContainer 
                requestTabs={requestTabs}
                setRequestTabs={setRequestTabs}
                selectedRequest={selectedRequest}
                requestSection="params"
            />
        </>
    )
}
export default ParamsContainer