import React, { ChangeEvent, SetStateAction, useEffect } from "react"
import { BsTrash3 } from "react-icons/bs";

const KeyValueHeader: React.FC = () => {
    return(
        <>
            <div className="key-value-header">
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

interface KeyValueRowProps {
    index: number,
    rowKey: string | null,
    rowValue: string | null,
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>, 
    requestSection: "body" | "params" | "headers"
}

type UpdateKeyValueRowType = (
    e: ChangeEvent<HTMLInputElement>, 
    index: number, 
    selectedRequest: string, 
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>, 
    requestSection: "body" | "params" | "headers"
) => void
type DeleteKeyValueRowType = (
    index: number, 
    selectedRequest: string, 
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>, 
    requestSection: "body" | "params" | "headers"
) => void

const updateRowKey: UpdateKeyValueRowType = (e, index, selectedRequest, setRequestTabs, requestSection) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newRequestSection = [...selectedRequestData[requestSection]]
            newRequestSection[index].key = e.target.value
            const newRequestData = {...selectedRequestData, [requestSection]: newRequestSection}
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const updateRowValue: UpdateKeyValueRowType = (e, index, selectedRequest, setRequestTabs, requestSection) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newRequestSection = [...selectedRequestData[requestSection]]
            newRequestSection[index].value = e.target.value
            const newRequestData = {...selectedRequestData, [requestSection]: newRequestSection}
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const deleteRow: DeleteKeyValueRowType = (index, selectedRequest, setRequestTabs, requestSection) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newRequestSection = [...selectedRequestData[requestSection]]
            newRequestSection[index].key = null
            newRequestSection[index].value = null

            const filteredRequestSection = newRequestSection.filter(rq => (rq.key || rq.value))
            const newRequestData = {...selectedRequestData, [requestSection]: filteredRequestSection.length? filteredRequestSection: [{key: null, value: null}]}
            newRequestTabMap.set(selectedRequest, newRequestData)
        }
        return newRequestTabMap
    })
}
const KeyValueRow: React.FC<KeyValueRowProps> = ({index, rowKey, rowValue, selectedRequest, setRequestTabs, requestSection}) => {
    return(
        <>
        <div className={`key-value-row ${(rowKey || rowValue)? "key-value-row-delete-true" : ""}`}>
            <div></div>
            <div>
                <input 
                    type="text" 
                    placeholder="Key"
                    value={rowKey? rowKey : ""} 
                    onChange={(e) => updateRowKey(e, index, selectedRequest, setRequestTabs, requestSection)}
                />
            </div>
            <div>
                <input 
                    type="text" 
                    placeholder="Value"
                    value={rowValue? rowValue : ""} 
                    onChange={(e) => updateRowValue(e, index, selectedRequest, setRequestTabs, requestSection)}
                />
            </div>
            <button onClick={() => deleteRow(index, selectedRequest, setRequestTabs, requestSection)}>
                <BsTrash3 />
            </button>
        </div>
        </>
    )
}



interface KeyValueContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>,
    requestSection: "body" | "params" | "headers"
}
const KeyValueContainer: React.FC<KeyValueContainerProps> = ({requestTabs, selectedRequest, setRequestTabs, requestSection}) => {
    const selectedRequestData = requestTabs.get(selectedRequest)
    useEffect(() => {
        if (selectedRequestData) {
            const rq = selectedRequestData[requestSection]
            if (rq && rq.length) {
                if (rq[rq.length-1].key || rq[rq.length-1].value) {
                    setRequestTabs(prev => {
                        const newRequestTabMap = new Map(prev)
                        
                        const selectedRequestData = newRequestTabMap.get(selectedRequest)
                        if (selectedRequestData) {
                            const newRequestTabData = {...selectedRequestData, [requestSection]: [...selectedRequestData[requestSection], {key: null, value: null}]}
                            newRequestTabMap.set(selectedRequest, newRequestTabData)
                        }
                        return newRequestTabMap
                    })
                }
            }
        }
    }, [requestTabs])
    return(
        <>
            <div className="key-value-container">
                <KeyValueHeader />
                {selectedRequestData?.[requestSection].map((row, i) => {
                    return(
                        <KeyValueRow
                            key={i}
                            index={i}
                            rowKey={row.key}
                            rowValue={row.value}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                            requestSection={requestSection}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default KeyValueContainer