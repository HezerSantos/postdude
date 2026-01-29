import React, { ChangeEvent, SetStateAction } from "react"
import api from "../../app.config"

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



const updateRequestUrl = (e: ChangeEvent<HTMLInputElement>, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)
        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newRequestData = {...selectedRequestData, url: e.target.value}
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const sendRequest = async(selectedRequest: string, requestTabs: Map<string, RequestTabType>, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    try{
        const selectedRequestData = requestTabs.get(selectedRequest)
        if (selectedRequestData) {
            const res = await api.post("/api/request", {
                body: selectedRequestData.body.filter(i => (i.key !== null && i.value !== null)),
                params: selectedRequestData.params.filter(i => (i.key !== null && i.value !== null)),
                headers: selectedRequestData.headers.filter(i => (i.key !== null && i.value !== null)),
                method: selectedRequestData.method,
                url: selectedRequestData.url,
                count: 1
            })

            const responseData = res.data
            console.log(responseData)
            setRequestTabs(prev => {
                const newRequestTabMap = new Map(prev)
                const selectedRequestData = newRequestTabMap.get(selectedRequest)

                if (selectedRequestData) {
                    const newRequestData = {...selectedRequestData, response: responseData}
                    newRequestTabMap.set(selectedRequest, newRequestData)
                }
                return newRequestTabMap
            })
        }
    } catch (e) {
        console.error(e)
    }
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
                        <input 
                            className="url-string" 
                            placeholder="Enter URL or paste text" 
                            value={selectedRequestData? selectedRequestData.url : ""}
                            onChange={(e) => updateRequestUrl(e, selectedRequest, setRequestTabs)}
                        />
                    </div>
                </div>
                <button onClick={() => sendRequest(selectedRequest, requestTabs, setRequestTabs)}>
                    Send
                </button>
            </div>
        </>
    )
}

export default UrlBar