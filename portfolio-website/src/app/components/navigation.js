import Image from 'next/image';
import "./navigation.css";

export default function Navigation() {
  return (
    <nav>
      <div className="logo">
        <Image src="/jorgen.jpg" alt="Jorgen" width={150} height={100} style={{borderRadius: '50%'}} />
      </div>

      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}