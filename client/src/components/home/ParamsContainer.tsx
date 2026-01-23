import React, { ChangeEvent, SetStateAction, useEffect } from "react"
import { BsTrash3 } from "react-icons/bs";
const ParamsHeader: React.FC = () => {
    return(
        <>
            <div className="params-header">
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

interface ParamsRowProps {
    index: number,
    paramKey: string | null,
    paramValue: string | null,
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const updateParamKey = (e: ChangeEvent<HTMLInputElement>, index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newParams = [...selectedRequestData.params]
            newParams[index].key = e.target.value
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: newParams,
                headers: selectedRequestData.headers,
                body: selectedRequestData.body
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const updateParamValue = (e: ChangeEvent<HTMLInputElement>, index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newParams = [...selectedRequestData.params]
            newParams[index].value = e.target.value
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: newParams,
                headers: selectedRequestData.headers,
                body: selectedRequestData.body
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabMap
    })
}

const deleteParam =  (index: number, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)

        const selectedRequestData = newRequestTabMap.get(selectedRequest)

        if (selectedRequestData) {
            const newParams = [...selectedRequestData['params']]
            newParams[index].key = null
            newParams[index].value = null

            const filteredParams = newParams.filter(param => (param.key || param.value))
            const newRequestData = {
                id: selectedRequestData.id,
                method: selectedRequestData.method,
                name: selectedRequestData.name,
                params: filteredParams.length? filteredParams : [{key: null, value: null}],
                headers: selectedRequestData.headers,
                body: selectedRequestData.body
            }
            newRequestTabMap.set(selectedRequest, newRequestData)
        }
        return newRequestTabMap
    })
}
const ParamsRow: React.FC<ParamsRowProps> = ({index, paramKey, paramValue, selectedRequest, setRequestTabs}) => {
    return(
        <>
        <div className={`params-row ${(paramKey || paramValue)? "params-row-delete-true" : ""}`}>
            <div></div>
            <div>
                <input 
                    type="text" 
                    placeholder="Key"
                    value={paramKey? paramKey : ""} 
                    onChange={(e) => updateParamKey(e, index, selectedRequest, setRequestTabs)}
                />
            </div>
            <div>
                <input 
                    type="text" 
                    placeholder="Value"
                    value={paramValue? paramValue : ""} 
                    onChange={(e) => updateParamValue(e, index, selectedRequest, setRequestTabs)}
                />
            </div>
            <button onClick={() => deleteParam(index, selectedRequest, setRequestTabs)}>
                <BsTrash3 />
            </button>
        </div>
        </>
    )
}



interface ParamsContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}
const ParamsContainer: React.FC<ParamsContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    const selectedRequestData = requestTabs.get(selectedRequest)
    useEffect(() => {
        const params = selectedRequestData?.params
        if (params && params.length) {
            if (params[params.length-1].key || params[params.length-1].value) {
                setRequestTabs(prev => {
                    const newRequestTabMap = new Map(prev)
                    
                    const selectedRequestData = newRequestTabMap.get(selectedRequest)
                    if (selectedRequestData) {
                        const newRequestTabData = {
                            id: selectedRequest,
                            method: selectedRequestData.method,
                            params: [...selectedRequestData.params, {key: null, value: null}],
                            headers: selectedRequestData.headers,
                            name: selectedRequestData.name,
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
            <div className="params-container">
                <ParamsHeader />
                {selectedRequestData?.params?.map((param, i) => {
                    return(
                        <ParamsRow 
                            key={i}
                            index={i}
                            paramKey={param.key}
                            paramValue={param.value}
                            selectedRequest={selectedRequest}
                            setRequestTabs={setRequestTabs}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default ParamsContainer