import React, { ChangeEvent, SetStateAction, useEffect } from "react"
import { BsTrash3 } from "react-icons/bs";
const BodyHeader: React.FC = () => {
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

interface BodyRowProps {
    index: number,
    bodyKey: string | null,
    bodyValue: string | null,
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const updateBodyKey = (e: ChangeEvent<HTMLInputElement>, index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newBody = [...selectedRequestData.body]
            newBody[index].key = e.target.value
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: selectedRequestData.params,
                headers: selectedRequestData.headers,
                body: newBody
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const updateBodyValue = (e: ChangeEvent<HTMLInputElement>, index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newBody = [...selectedRequestData.body]
            newBody[index].value = e.target.value
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: selectedRequestData.params,
                headers: selectedRequestData.headers,
                body: newBody
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const deleteBody =  (index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newBody = [...selectedRequestData['body']]
            newBody[index].key = null
            newBody[index].value = null

            const filteredBody = newBody.filter(body => (body.key || body.value))
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: selectedRequestData.params,
                headers: selectedRequestData.headers,
                body: filteredBody.length? filteredBody : [{key: null, value: null}],
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }
        return newRequestTabMap
    })
}
const BodyRow: React.FC<BodyRowProps> = ({index, bodyKey, bodyValue, selectedRequest, setRequestTabs}) => {
    return(
        <>
        <div className={`headers-row ${(bodyKey || bodyValue)? "headers-row-delete-true" : ""}`}>
            <div></div>
            <div>
                <input 
                    type="text" 
                    placeholder="Key"
                    value={bodyKey? bodyKey : ""} 
                    onChange={(e) => updateBodyKey(e, index, selectedRequest, setRequestTabs)}
                />
            </div>
            <div>
                <input 
                    type="text" 
                    placeholder="Value"
                    value={bodyValue? bodyValue : ""} 
                    onChange={(e) => updateBodyValue(e, index, selectedRequest, setRequestTabs)}
                />
            </div>
            <button onClick={() => deleteBody(index, selectedRequest, setRequestTabs)}>
                <BsTrash3 />
            </button>
        </div>
        </>
    )
}



interface BodyContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}
const BodyContainer: React.FC<BodyContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    const selectedRequestData = requestTabs.get(selectedRequest)
    useEffect(() => {
        const body = selectedRequestData?.body
        if (body && body.length) {
            if (body[body.length-1].key || body[body.length-1].value) {
                setRequestTabs(prev => {
                    const newRequestTabMap = new Map(prev)
                    
                    const selectedRequestData = newRequestTabMap.get(selectedRequest)
                    if (selectedRequestData) {
                        const newRequestTabData = {
                            id: selectedRequest,
                            method: selectedRequestData.method,
                            params: selectedRequestData.params,
                            name: selectedRequestData.name,
                            headers: selectedRequestData.headers,
                            body: [...selectedRequestData.body, {key: null, value: null}]
                            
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
                <BodyHeader />
                {selectedRequestData?.body?.map((body, i) => {
                    return(
                        <BodyRow 
                            key={i}
                            index={i}
                            bodyKey={body.key}
                            bodyValue={body.value}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default BodyContainer