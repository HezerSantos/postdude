import React, { SetStateAction } from "react";
import RequestTab from "./RequestTab";
import { FaPlus } from "react-icons/fa6";


interface RequestTabContainerProps {
    requestTabs: Map<string, RequestTabType> | []
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
    setSelectedRequest: React.Dispatch<SetStateAction<string>>
}

const addNewRequestTab = (setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabMap = new Map(prev)
        const newId = crypto.randomUUID()
        const newRequest = {
            id: newId,
            method: "GET",
            url: "",
            params: [{key: null, value: null}],
            headers: [{key: null, value: null}],
            body: [{key: null, value: null}],
            response: null
        }
        newRequestTabMap.set(newId, newRequest)
        return newRequestTabMap
    })
}
const RequestTabContainer: React.FC<RequestTabContainerProps> = ({requestTabs, selectedRequest, setRequestTabs, setSelectedRequest}) => {
    return(
        <>
            <section className="page-section">
                <div className="page-section__child request-tab-container">
                    {[...requestTabs].map(([key, {id, method, name}]) => {
                        return(
                            <RequestTab 
                                id={id}
                                key={key}
                                method={method}
                                name={name}
                                selectedRequest={selectedRequest}
                                setSelectedRequest={setSelectedRequest}
                                setRequestTabs={setRequestTabs}
                            />
                        )
                    })}
                    <button 
                        className="request-add"
                        onClick={() => addNewRequestTab(setRequestTabs)}
                    >
                        <FaPlus />
                    </button>
                </div>
            </section>
        </>
    )
}

export default RequestTabContainer