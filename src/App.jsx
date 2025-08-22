// import React, {useState} from 'react';
// import './App.css';
// import Button from './Button';

// const name = 'nissho';

// function App() {
//   const [count, setCount] = useState(0)

//   const plus1 = () => {
//     setCount(prev => prev + 1);
//   }
//   const minus1 = () => {
//     setCount(prev => prev - 1);
//   }
//   const plus2 = () => {
//     setCount(prev => prev + 2);
//   }

//   return (
//     <div className="App">
//       <p>カウント: {count}</p>
//       <Button btn_click={plus1} btn_txt='1増やす' />
//       <Button btn_click={minus1} btn_txt='1減らす' />
//       <Button btn_click={plus2} btn_txt='2増やす' />
//     </div>
//   );
// }

// export default App;

import './App.css';
import React, { useState } from 'react';

function App() {
  const [ notes, setNotes ] = useState([]);
  const [selectedNote, setSelectedNote ] = useState(null);
  const [ editedText, setEditedText] = useState("");

  const handleNoteAdd = () => {
    // 新しいオブジェクトの追加
    const newNote = {
      id: Date.now(),
      // 下の画像は目元入力してから変換
      text: "新規ノート"
    }
    setNotes([...notes, newNote]);
    setSelectedNote(newNote);
    setEditedText(newNote.text)
  };

  const handleSelect = (note) => {
    console.log(note);
    setSelectedNote(note);
    setEditedText(note.text);
  }

  const handleDelete = (noteId) => {
    const filterdNote = notes.filter((note)=> note.id !== noteId)
    setNotes(filterdNote);
  
    if(filterdNote.length > 0){
      const lastNote = filterdNote[filterdNote.length - 1];
      setSelectedNote(lastNote);
    } else {
      setSelectedNote(null);
    }
  };

  const handleChange = (e) => {
    console.log(e.target.value);
    setEditedText(e.target.value);
  }

  const handleSave = () => {
    const updateNotes = notes.map((note)=>{
      if(note.id == selectedNote.id){
        return {...note, text: editedText}
      }
      return note;
    });
    console.log(updateNotes);
    setNotes(updateNotes);
  }

  return (
    <div className="app-container">
      {/* sidebar */}
      <div className='sidebar'>
        <button id="create" onClick={handleNoteAdd}>ノート追加</button>
        <ul>
          {notes.map((note)=>(
          <li id={note.id} className={selectedNote.id == note.id ? "selected" : ""}>
            <button onClick={() => handleDelete(note.id)} className='delete'>削除</button>
            <span onClick={() => handleSelect(note)}>{note.text}</span>
          </li>
          ))}
        </ul>
      </div>
      {/* main */}
      <div className='main'>
        {selectedNote ? (
          <>
        <h2>内容</h2>
        <textarea value={editedText} onChange={handleChange}/>
        <button onClick={handleSave} className='save'>保存</button>
        </>
        ) : (
          <div>
            ノートを作成してください。
          </div>
        )}
      </div>
    </div>
  )
}

export default App