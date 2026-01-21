import { useEffect, useState } from "react"
import "../../assets/styles/home/home.css"
import RequestTabContainer from "../../components/home/RequestTabContainer"

interface RequestTabType {
    id: string,
    method: string,
    name?: string,
}

const req = new Map([
  ["1", { id: "1", method: "GET" }],
  ["2", { id: "2", method: "POST" }],
  ["3", { id: "3", method: "PUT" }],
  ["4", { id: "4", method: "DELETE" }],
]);


const Home: React.FC = () => {
    const [ requestTabs, setRequestTabs ] = useState<Map<string, RequestTabType>>(req)
    const [ selectedRequest, setSelectedRequest ] = useState<string>("")

    useEffect(() => {
        if(requestTabs.size) {
            setSelectedRequest([...requestTabs][requestTabs.size - 1][1].id)
        }
    }, [requestTabs])
    return(
        <>
            <main className="postdude-main">
                <RequestTabContainer 
                    requestTabs={requestTabs}
                    setRequestTabs={setRequestTabs}
                    selectedRequest={selectedRequest}
                    setSelectedRequest={setSelectedRequest}
                />
            </main>
        </>
    )
}

export default Home