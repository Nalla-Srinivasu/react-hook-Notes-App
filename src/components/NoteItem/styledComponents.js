// Style your elements here

import styled from 'styled-components'

export const NoteContainer = styled.li`
  list-style-type: none;
  height: 150px;
  width: 300px;
  background-color: #ffffff;
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  border-radius: 5px;
  box-shadow: 0px 0px 1px #1e293b, 0px 0px 2px #475569;
  margin-left: 10px;
  margin-bottom: 10px;
`

export const NotesItemHeading = styled.h3`
  font-weight: bolder;
  font-family: 'Roboto';
  color: #334155;
`

export const NotesItemContent = styled.p`
  font-family: 'Roboto';
`
