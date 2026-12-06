import {useLang} from "../../context/LangContext";
import logo from "../../assets/ainorx-logo.png";
export default function Footer(){const {u}=useLang();return <footer style={{textAlign:"center"}}><div className="w"><img src={logo} alt="AINORX – Intelligence Beyond Threats" className="fl"/>© 2026 AINORX. {u.rights}</div></footer>}
