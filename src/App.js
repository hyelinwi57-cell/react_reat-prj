import Product from './components/Product';
import Main from './components/page/Main';
import Header from './components/layout/Header';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import View from './components/page/View';
import Write from './components/page/Write';
import Content from './components/page/Content';
import About from './components/page/About';
import {styled} from "styled-components"


const Button = styled.button`
  margin : 10px;
  padding : 10px;
  border-radius : 5px;
  font-size : 1rem;

  color : ${props=>props.color || 'gray'};
  background-color : ${props => props.backgroundColor || 'red'};

  ${props => props.type === 'primary' && `color:orange; background-color:purple`}
  ${props => {
    return props.type === 'primary' && `color:orange; background-color:purple`
  }}
`;

function App() {
  return (
    <>
    <Button color="green" backgroundColor="white">버튼</Button>
    <Button type="primary">버튼</Button>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Main/>}/>

        {/*/view 빼주고, /빼주고 */}
        <Route path="/view">
          <Route path=":postId" element={<View/>}/>
          <Route path="content" element={<Content/>}/>
          <Route path="About" element={<About/>}/>
        </Route>
        
        <Route path="/write" element={<Write/>}/>
        <Route path="*" element={<div>404페이지</div>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
}
export default App;