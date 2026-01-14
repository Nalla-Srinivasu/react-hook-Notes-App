// Write your code here
import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import NoteItem from '../NoteItem'
import {
  MainContainer,
  ComponentTitle,
  Form,
  NotesFeatures,
  AddItemButton,
  TitleInput,
  TitleNoteInput,
  EmptyNotesView,
  EmptyNoteImg,
  EmptyTitle,
  EmptyDescription,
  NotesContainer,
} from './styledComponents'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [titleNotes, setTitleNotes] = useState('')
  const [NotesList, setNotesList] = useState([])

  const onChangeTitle = event => {
    setTitle(event.target.value)
  }

  const onChangeContent = event => {
    setTitleNotes(event.target.value)
  }

  const onAddNoteItem = event => {
    event.preventDefault()
    const newNotes = {
      id: uuidv4(),
      title,
      titleNotes,
    }
    setNotesList(preventData => [...preventData, newNotes])
    setTitle('')
    setTitleNotes('')
  }

  return (
    <MainContainer>
      <ComponentTitle>Notes</ComponentTitle>
      <Form onSubmit={onAddNoteItem}>
        <NotesFeatures>
          <TitleInput
            type="text"
            placeholder="Title"
            onChange={onChangeTitle}
            value={title}
          />
          <TitleNoteInput
            type="text"
            placeholder="Take a Note..."
            onChange={onChangeContent}
            value={titleNotes}
          />
        </NotesFeatures>
        <AddItemButton type="submit">Add</AddItemButton>
      </Form>
      {NotesList.length > 0 ? (
        <NotesContainer>
          {NotesList.map(eachItem => (
            <NoteItem key={eachItem.id} noteDetails={eachItem} />
          ))}
        </NotesContainer>
      ) : (
        <EmptyNotesView>
          <EmptyNoteImg
            src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
            alt="notes empty"
          />
          <EmptyTitle>No Notes Yet</EmptyTitle>
          <EmptyDescription>Notes you add will appear here</EmptyDescription>
        </EmptyNotesView>
      )}
    </MainContainer>
  )
}

export default Notes
