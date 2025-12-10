import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [applied, setApplied] = useState([]);
  const [interview, setInterview] = useState([]);
  const [offer, setOffer] = useState([]);
  const [joined, setJoined] = useState([]);
  const [input, setInput] = useState("");

  const [openApplied, setOpenApplied] = useState(true);
  const [openInterview, setOpenInterview] = useState(false);
  const [openOffer, setOpenOffer] = useState(false);
  const [openJoined, setOpenJoined] = useState(false);

  const loadData = async () => {
    const a = await axios.get("https://jobbuddy-2g8f.onrender.com/applied");
    const i = await axios.get("https://jobbuddy-2g8f.onrender.com/interview");
    const o = await axios.get("https://jobbuddy-2g8f.onrender.com/offer");
    const j = await axios.get("https://jobbuddy-2g8f.onrender.com/joined");

    setApplied(a.data.companies);
    setInterview(i.data.companies);
    setOffer(o.data.companies);
    setJoined(j.data.companies);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addCompany = async () => {
    if (!input.trim()) return;
    await axios.post("https://jobbuddy-2g8f.onrender.com/applied", { name: input });
    setInput("");
    loadData();
  };

  const deleteCompany = async (name) => {
    await axios.delete(`https://jobbuddy-2g8f.onrender.com/applied/${name}`);
    loadData();
  };

  const promoteCompany = async (name) => {
    await axios.post(`https://jobbuddy-2g8f.onrender.com/promote/${name}`);
    loadData();
  };

  const rejectCompany = async (name) => {
    await axios.post(`https://jobbuddy-2g8f.onrender.com/reject/${name}`);
    loadData();
  };

  const offerCompany = async (name) => {
    await axios.post(`https://jobbuddy-2g8f.onrender.com/offer/${name}`);
    loadData();
  };

  const joinCompany = async (name) => {
    await axios.post(`https://jobbuddy-2g8f.onrender.com/join/${name}`);
    loadData();
  };

  const removeOffer = async (name) => {
    await axios.delete(`https://jobbuddy-2g8f.onrender.com/offer/${name}`);
    loadData();
  };

  const removeJoined = async (name) => {
    await axios.delete(`https://jobbuddy-2g8f.onrender.com/joined/${name}`);
    loadData();
  };


  return (
    <div className="container">
<h1 className="title">
  <span className="title-sub">転職⭐️進捗</span>
  <span className="title-main">　ジョブバディ</span>
</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="企業名"
      />
      <button onClick={addCompany}>追加</button>

      {/* 書類選考中 */}
      <h2>
        書類選考中（{applied.length}社）
        <button className="mini" onClick={() => setOpenApplied(!openApplied)}>
          {openApplied ? "非表示" : "詳細を表示"}
        </button>
      </h2>

      {openApplied && (
        <ul>
          {applied.map((name) => (
            <li key={name}>
              {name}
              <span className="right">
                <button onClick={() => deleteCompany(name)}>❌</button>
                <button onClick={() => promoteCompany(name)}>🎤 面接へ</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* 面接通過 */}
      <h2>
        面接通過（{interview.length}社）
        <button className="mini" onClick={() => setOpenInterview(!openInterview)}>
          {openInterview ? "非表示" : "詳細を表示"}
        </button>
      </h2>

      {openInterview && (
        <ul>
          {interview.map((name) => (
            <li key={name}>
              {name}
              <span className="right">
                <button onClick={() => rejectCompany(name)}>❌</button>
                <button onClick={() => offerCompany(name)}>内定</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* 内定 */}
      <h2>
        🎉 内定（{offer.length}社）
        <button className="mini" onClick={() => setOpenOffer(!openOffer)}>
          {openOffer ? "非表示" : "詳細を表示"}
        </button>
      </h2>

      {openOffer && (
        <ul>
          {offer.map((name) => (
            <li key={name}>
              {name}
              <span className="right">
                <button onClick={() => removeOffer(name)}>❌</button>
                <button onClick={() => joinCompany(name)}>入社</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* 入社済み */}
      <h2>
        🎊 入社済み（{joined.length}社）
        <button className="mini" onClick={() => setOpenJoined(!openJoined)}>
          {openJoined ? "非表示" : "詳細を表示"}
        </button>
      </h2>

      {openJoined && (
        <ul>
          {joined.map((name) => (
            <li key={name}>
              {name}
              <span className="right">
                <button onClick={() => removeJoined(name)}>❌</button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
