import React, { ChangeEvent, SetStateAction } from "react"

interface TitleContainerProps {
    requestTabs: Map<string, RequestTabType>
    selectedRequest: string
    setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>
}

const modifyRequestTitle = (e: ChangeEvent<HTMLInputElement>, selectedRequest: string, setRequestTabs: React.Dispatch<SetStateAction<Map<string, RequestTabType>>>) => {
    setRequestTabs(prev => {
        const newRequestTabsMap = new Map(prev)
        const selectedRequestData = newRequestTabsMap.get(selectedRequest)

        if (selectedRequestData) {
            const newRequestData = {...selectedRequestData, name: e.target.value}
            newRequestTabsMap.set(selectedRequest, newRequestData)
        }

        return newRequestTabsMap
    })
}
const TitleContainer: React.FC<TitleContainerProps> = ({requestTabs, selectedRequest, setRequestTabs}) => {
    return(
        <>
            <div className="title-container">
                <input 
                    type="text" 
                    onChange={(e) => modifyRequestTitle(e, selectedRequest, setRequestTabs)} 
                    value={requestTabs?.get(selectedRequest)?.name? requestTabs?.get(selectedRequest)?.name : ""}
                    placeholder="Title"
                />
            </div>
        </>
    )
}

export default TitleContainer