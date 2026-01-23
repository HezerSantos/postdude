import React, { ChangeEvent, SetStateAction, useEffect } from "react"
import { BsTrash3 } from "react-icons/bs";
const HeadersHeader: React.FC = () => {
    return(
        <>
            <div className="headers-header">
                <div></div>
                <div>
                    <p>Key</p>
                </div>
                <div>
                    <p>Value</p>
                </div>
            </div>
        </>
    )
}

interface HeadersRowProps {
    index: number,
    headerKey: string | null,
    headerValue: string | null,
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const updateHeaderKey = (e: ChangeEvent<HTMLInputElement>, index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newHeaders = [...selectedRequestData.headers]
            newHeaders[index].key = e.target.value
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: selectedRequestData.params,
                headers: newHeaders,
                body: selectedRequestData.body
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const updateHeaderValue = (e: ChangeEvent<HTMLInputElement>, index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newHeaders = [...selectedRequestData.headers]
            newHeaders[index].value = e.target.value
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: selectedRequestData.params,
                headers: newHeaders,
                body: selectedRequestData.body
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const deleteHeader =  (index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newHeaders = [...selectedRequestData['headers']]
            newHeaders[index].key = null
            newHeaders[index].value = null

            const filteredHeaders = newHeaders.filter(header => (header.key || header.value))
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: selectedRequestData.params,
                headers: filteredHeaders.length? filteredHeaders : [{key: null, value: null}],
                body: selectedRequestData.body
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }
        return newRequestTabMap
    })
}
const HeadersRow: React.FC<HeadersRowProps> = ({index, headerKey, headerValue, selectedRequest, setRequestTabs}) => {
    return(
        <>
        <div className={`headers-row ${(headerKey || headerValue)? "headers-row-delete-true" : ""}`}>
            <div></div>
            <div>
                <input 
                    type="text" 
                    placeholder="Key"
                    value={headerKey? headerKey : ""} 
                    onChange={(e) => updateHeaderKey(e, index, selectedRequest, setRequestTabs)}
                />
            </div>
            <div>
                <input 
                    type="text" 
                    placeholder="Value"
                    value={headerValue? headerValue : ""} 
                    onChange={(e) => updateHeaderValue(e, index, selectedRequest, setRequestTabs)}
                />
            </div>
            <button onClick={() => deleteHeader(index, selectedRequest, setRequestTabs)}>
                <BsTrash3 />
            </button>
        </div>
        </>
    )
}



interface HeadersContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}
const HeadersContainer: React.FC<HeadersContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    const selectedRequestData = requestTabs.get(selectedRequest)
    useEffect(() => {
        const headers = selectedRequestData?.headers
        if (headers && headers.length) {
            if (headers[headers.length-1].key || headers[headers.length-1].value) {
                setRequestTabs(prev => {
                    const newRequestTabMap = new Map(prev)
                    
                    const selectedRequestData = newRequestTabMap.get(selectedRequest)
                    if (selectedRequestData) {
                        const newRequestTabData = {
                            id: selectedRequest,
                            method: selectedRequestData.method,
                            params: selectedRequestData.params,
                            name: selectedRequestData.name,
                            headers: [...selectedRequestData.headers, {key: null, value: null}],
                            body: selectedRequestData.body
                            
                        }

                        newRequestTabMap.set(selectedRequest, newRequestTabData)
                    }

                    return newRequestTabMap
                })
            }
        }
    }, [requestTabs])
    return(
        <>
            <div className="headers-container">
                <HeadersHeader />
                {selectedRequestData?.headers?.map((header, i) => {
                    return(
                        <HeadersRow 
                            key={i}
                            index={i}
                            headerKey={header.key}
                            headerValue={header.value}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default HeadersContainer