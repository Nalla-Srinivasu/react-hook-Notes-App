// Write your code here

import {
  NoteContainer,
  NotesItemHeading,
  NotesItemContent,
} from './styledComponents'

const NoteItem = props => {
  const {noteDetails} = props
  const {title, titleNotes} = noteDetails
  return (
    <NoteContainer>
      <NotesItemHeading>{title}</NotesItemHeading>
      <NotesItemContent>{titleNotes}</NotesItemContent>
    </NoteContainer>
  )
}

export default NoteItem
