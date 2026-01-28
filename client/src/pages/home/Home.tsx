import { useEffect, useState } from "react"
import "../../assets/styles/home/home.css"
import RequestTabContainer from "../../components/home/RequestTabContainer"
import RequestContainer from "../../components/home/RequestContainer";
import ResponseContainer from "../../components/home/ResponseContainer";
const init = crypto.randomUUID()
const req = new Map([
    [
        init, 
        { 
            id: init, 
            method: "GET", 
            url: "", 
            name: "Untitled Request", 
            params: [{key: null, value: null}], 
            headers: [{key: null, value: null}], 
            body: [{key: null, value: null}],
            response: null
        }
    ],
]);


const Home: React.FC = () => {
    const [ requestTabs, setRequestTabs ] = useState<Map<string, RequestTabType>>(req)
    const [ selectedRequest, setSelectedRequest ] = useState<string>("")

    useEffect(() => {
        if(requestTabs.size) {
            setSelectedRequest([...requestTabs][requestTabs.size - 1][1].id)
        }
    }, [])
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
                <ResponseContainer requestTabs={requestTabs} selectedRequest={selectedRequest}/>
            </main>
        </>
    )
}

export default Home