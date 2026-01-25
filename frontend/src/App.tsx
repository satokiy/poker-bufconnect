import React, { useState } from 'react'
import { createConnectTransport } from "@connectrpc/connect-web";
import { createClient } from '@connectrpc/connect';
import { GreetService } from './gen/greet/v1/greet_pb';

const transport = createConnectTransport({
  baseUrl: "http://localhost:8080",
})

const client = createClient(GreetService, transport);

function App() {
  const [inputValue, setInputValue] = useState("")
  const [greeting, setGreeting] = useState<string>("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await client.greet({ name: inputValue })
    setGreeting(res.greeting)

    setInputValue("");
  }
  return <>
    <form onSubmit={onSubmit}>
      {greeting !== "" && <div>
        {greeting}</div>}
      <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} type="text" />
      <button type="submit">Send</button>
    </form>
  </>
}

export default App
