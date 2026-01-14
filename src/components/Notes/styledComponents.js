// Style your elements here
import styled from 'styled-components'

export const MainContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`

export const ComponentTitle = styled.h1`
  font-family: 'Bree Serif';
  font-weight: bolder;
  color: #4c63b6;
`

export const Form = styled.form`
  background-color: #ffffff;
  border-radius: 6px;
  height: 35vh;
  width: 65vw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0px 0px 10px #1e293b, 1px 2px 5px #475569;
  padding: 20px;
`

export const NotesFeatures = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
`

export const AddItemButton = styled.button`
  background-color: #4c63b6;
  border-radius: 4px;
  border: none;
  font-family: 'Roboto';
  color: #ffffff;
  height: 40px;
  width: 60px;
  align-self: flex-end;
`

export const TitleInput = styled.input`
  border: none;
  font-family: 'Roboto';
  font-weight: bolder;
  margin: 5px;
  border-style: none;
  padding: 5px;
  outline: none;
`

export const TitleNoteInput = styled.textarea`
  border: none;
  font-family: 'Roboto';
  margin: 5px;
  padding: 5px;
  outline: none;
`
export const EmptyNotesView = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const EmptyNoteImg = styled.img`
  width: 150px;
  height: 150px;
`

export const EmptyTitle = styled.h1`
  font-family: 'Roboto';
  font-size: bolder;
  color: #334155;
`

export const EmptyDescription = styled.p`
  font-family: 'Roboto';
  color: #aab8c8;
  font-size: 20px;
  font-weight: bolder;
`
export const NotesContainer = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: start;
  align-items: flex-start;
  list-style-type: none;
`
