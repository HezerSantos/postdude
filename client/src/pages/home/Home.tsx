import { useEffect, useState } from "react"
import "../../assets/styles/home/home.css"
import RequestTabContainer from "../../components/home/RequestTabContainer"
import RequestContainer from "../../components/home/RequestContainer";

interface RequestTabType {
    id: string,
    method: string,
    name?: string,
}

const req = new Map([
  ["1", { id: "1", method: "GET", name: "Untitled Request" }],
  ["2", { id: "2", method: "POST", name: "Untitled Request" }],
  ["3", { id: "3", method: "PUT", name: "Untitled Request" }],
  ["4", { id: "4", method: "DELETE", name: "Untitled Request" }],
]);


const Home: React.FC = () => {
    const [ requestTabs, setRequestTabs ] = useState<Map<string, RequestTabType>>(req)
    const [ selectedRequest, setSelectedRequest ] = useState<string>("")

    // useEffect(() => {
    //     if(requestTabs.size) {
    //         setSelectedRequest([...requestTabs][requestTabs.size - 1][1].id)
    //     }
    // }, [requestTabs])
    return(
        <>
            <main className="postdude-main">
                <RequestTabContainer 
                    requestTabs={requestTabs}
                    setRequestTabs={setRequestTabs}
                    selectedRequest={selectedRequest}
                    setSelectedRequest={setSelectedRequest}
                />
                <RequestContainer 
                    selectedRequest={selectedRequest}
                    requestTabs={requestTabs}
                    setRequestTabs={setRequestTabs}
                />
            </main>
        </>
    )
}

export default Home