import { IoClose } from "react-icons/io5";
import React, { SetStateAction } from "react";

interface RequestTabType {
    id: string,
    method: string,
    params: {key: string | null, value: string | null}[]
    name?: string,
}

interface RequestTabProps {
    id: string
    method: string,
    selectedRequest: string
    setSelectedRequest: React.Dispatch<SetStateAction<string>>
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
    name?: string,
}


const requestColorMap = new Map([
    ["GET", "request-get"],
    ["POST", "request-post"],
    ["PUT", "request-put"],
    ["DELETE", "request-delete"],
])

const deleteRequestTab = (setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>, id: string) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)
        newRequestTabMap.delete(id)
        return newRequestTabMap
    })
}

const RequestTab: React.FC<RequestTabProps> = ({id, method, selectedRequest, setSelectedRequest, setRequestTabs, name}) => {
    return(
        <>
            <div 
                className={`request-tab ${selectedRequest === id? "request-tab-selected" : ""}`}
                onClick={() => setSelectedRequest(id)}
            >
                <p>
                    <span className={requestColorMap.get(method)}>{method.slice(0,3)}</span> 
                    <span>{name? name : "Untitled Request"}</span>
                </p>
                <button onClick={() => deleteRequestTab(setRequestTabs, id)}><IoClose /></button>
            </div>
        </>
    )
}

export default RequestTab