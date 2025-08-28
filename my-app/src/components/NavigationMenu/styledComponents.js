import styled from 'styled-components'

export const NavigationMenu = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

export const MenuTab = styled.li`
  display: flex;
  align-items: center;
  padding: 12px;
  background: ${({$isActive, $theme}) =>
    $isActive ? ($theme ? '#f0f0f0' : '#333') : 'transparent'};
  font-weight: ${({$isActive}) => ($isActive ? 'bold' : 'normal')};
`

export const TabName = styled.span`
  margin-left: 8px;
  color: ${({$isActive, $theme}) =>
    $isActive ? '#de1414' : $theme ? '#000' : '#fff'};
`
