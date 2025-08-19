
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AuthForm from './component/AuthForm'; 
import WelcomePage from './component/WelcomePage'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthForm />} />
        <Route path="/welcome" element={<WelcomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
