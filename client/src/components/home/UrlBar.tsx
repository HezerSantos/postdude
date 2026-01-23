import React, { ChangeEvent, SetStateAction } from "react"

interface UrlBarProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const updateRequestMethod = (e: ChangeEvent<HTMLSelectElement>, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)
        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newRequestData = {...selectedRequestData, ['method']: e.target.value}
            newRequestTabMap.set(selectedRequest, newRequestData)
        }
        return newRequestTabMap
    })
}

const sendRequest = (selectedRequest: string, requestTabs: Map<string, RequestTabType>) => {
    console.log(requestTabs.get(selectedRequest))
}
const UrlBar: React.FC<UrlBarProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {

    const selectedRequestData = requestTabs.get(selectedRequest)
    return(
        <>
            <div className="request-url-bar">
                <div className="url-navigation">
                    <select className="url-method" value={selectedRequestData?.method} onChange={(e) => updateRequestMethod(e, selectedRequest, setRequestTabs)}>
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                    </select>
                    <div>
                        <input className="url-string" placeholder="Enter URL or paste text"/>
                    </div>
                </div>
                <button onClick={() => sendRequest(selectedRequest, requestTabs)}>
                    Send
                </button>
            </div>
        </>
    )
}

export default UrlBar