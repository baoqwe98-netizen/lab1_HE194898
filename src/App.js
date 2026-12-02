import './App.css';
import { StudentProfile } from './components/StudentProfile';
import studentProfile from './datas/student';


function App() {
  return (
    <div>
      <StudentProfile {...studentProfile} />
    </div>
  );
}

export default App;
