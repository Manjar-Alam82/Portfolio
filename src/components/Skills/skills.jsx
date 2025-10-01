import { FaCss3Alt, FaGithubSquare, FaGitSquare, FaHtml5, FaLinkedin } from 'react-icons/fa';
import './Skills.css';
import { TbBrandJavascript } from 'react-icons/tb';
import { IoLogoReact } from 'react-icons/io5';

function Skills() {
  return (
    <div id='Skill' className="cont-3">
      <h1 className='skill'> SKILLS HUB </h1>
      <div className='skill1'>
        <div className='html'>

          <FaHtml5 className='fah-icon' />
          <p className='parag'> HTML5 </p>
        </div>

        <div className='css'>
          <FaCss3Alt className='fac-icon' />
          <p className='parag1'> CSS3</p>
        </div>

        <div className='javascript'>
          <TbBrandJavascript className='javascript6' />
          <p className='parag2'> JavaScript </p>
        </div>

        <div className='react'>
          <IoLogoReact className='loreact' />
          <p className='parag3'> React.js </p>
        </div>

        <div className='node'>
          <FaGitSquare className='gitsq' />
          <p className='parag4'> GitSquare </p>
        </div>

        <div className='mongodb'>
          <FaGithubSquare className='github' />
          <p className='parag5'> Github </p>
        </div>
      </div>
    </div>

  )
}
export default Skills