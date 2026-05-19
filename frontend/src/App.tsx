import AtmosphericBackground from './components/AtmosphericBackground';
import Navbar from './components/Navbar';
import UserTypes from './components/UserTypes';
import FileUpload from './components/FileUpload';
import ResearchPaper from './components/ResearchPaper';

export default function App() {
  return (
    <div id='home' className='w-full relative'>
      <AtmosphericBackground />

      <div className='relative z-10'>
        <Navbar />
        <FileUpload />
        <UserTypes />
        <ResearchPaper />
      </div>
    </div>
  );
}
