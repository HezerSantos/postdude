import { JsonView } from "react-json-view-lite";
import "react-json-view-lite/dist/index.css";


interface JSONContainerProps {
  json: string | Record<any, any> | undefined
}
const JSONContainer: React.FC<JSONContainerProps> = ({json}) => {
  return(
    <>
      {json && (
        <>
          <div className="json-view">
            <JsonView data={json} />
          </div>
        </>
      )}
    </>
  )
}

export default JSONContainer