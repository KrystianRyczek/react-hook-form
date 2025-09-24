import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import UserFormData from "./components/UserFormData";

function App() {
  const [data, setData] = useState(null);
  return (
    <>
      {!data && <Form setData={setData} />}
      {data && <UserFormData data={data} />}
    </>
  );
}

export default App;
