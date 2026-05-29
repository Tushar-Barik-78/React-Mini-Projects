import { RiFindReplaceLine } from "react-icons/ri";
import FooterContent from '../API/footerContent.json';
import { IoMailOpenOutline } from "react-icons/io5";
import { MdOutlinePhoneAndroid } from "react-icons/md";

const Footer = () => {  

    const iconMap = {
        RiFindReplaceLine : <RiFindReplaceLine />,
        MdOutlinePhoneAndroid:<MdOutlinePhoneAndroid/>,
        IoMailOpenOutline:<IoMailOpenOutline/>
    }

  return (
    <section className="section-footer">
        <div className='container grid grid-3-cols'>
            {
                FooterContent.map((curEle)=>{
                    const {logo,title,location} = curEle;
                    return(
                        <div className="footer-div">
                            <div className="footer-logo">{iconMap[logo]}</div>
                            <div className="footer-message">
                                <h2>{title}</h2>
                                <p>{location}</p>
                            </div>
                        </div>
                    )
                })
            }
        </div>
        <div className="copyright-section"></div>
    </section>
  )
}

export default Footer