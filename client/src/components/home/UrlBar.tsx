import React, { ChangeEvent, SetStateAction } from "react"

interface RequestTabType {
    id: string,
    method: string,
    params: {key: string | null, value: string | null}[]
    name?: string,
}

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
            const newRequestData = {
                id: selectedRequestData.id,
                method: e.target.value,
                params: selectedRequestData.params,
                name: selectedRequestData.name
            }

            newRequestTabMap.set(selectedRequest, newRequestData)
        }
        return newRequestTabMap
    })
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
                <button>
                    Send
                </button>
            </div>
        </>
    )
}

export default UrlBar