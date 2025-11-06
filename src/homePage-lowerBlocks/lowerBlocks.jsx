import React from "react";
import "./lowerBlocksStyles.css";
import mainimg from "../assets/mainimg.png";
import call from "../assets/call.png";
import location from "../assets/Location.png";
import message from "../assets/Message.png";
import facebook from "../assets/facebook.png";
import instagram from "../assets/instagram.png";
import linkedin from "../assets/linkedin.png";
import email from "../assets/email.png";
import rightimg1 from "../assets/rightimg1.png";
import rightimg2 from "../assets/rightimg2.png";


function LowerBlocks() {
  return(
    <>
    <div className="lowerBlock">

      <div className="lowerBlockConteiner">
      <div  className="leftBlock">
        <div className="aboutUs">
          <h2>ჩვენ შესახებ</h2>
          <p>რისამე შინაარსი, ჩამოყალიბებული წერილობით;
             დაწერილი ან დაბეჭდილი თხზულება, ოფიციალური
              დოკუმენტი და სხვა. ეს ნივთი დღეს ჩვენი ყოველდღიური 
              ცხოვრების განუყოფელი ნაწილია. სარკეს ადამიანები იყენებენ 
              როგორც პირადი დანიშნულებით ჰიგიენური პროცედურების დროს,
              ღიატექსტიწარმოადგენს შემავალ მონაცემებს კრიპტოგრაფიული ალგორითმებისათვის...
            </p>

        </div>

        <div className="left-under-conteriner">
          <div className="leftUnderImg">
            <img src={mainimg} alt="mainimg" className="mainimg" />
          </div>
          <div className="contactsMainBlock">
          <div className="contactItems">
              <h2>კონტაქტი</h2>

               <div className="contacts">
              <div className="contactsImgs">
                <img src={location} alt="location"  className="location"/>
                <p>იოსებიძის 49</p>

              </div>

               <div className="contactsImgs">
                <img src={message} alt="message"  className="message"/>
                <p>Palitra@gmail.com</p>
              </div>

                  <div className="contactsImgs">
                <img src={call} alt="call"  className="call"/>
                <p>+995555-764-980</p>
              </div>

             
            </div>

 
          </div>
<div className="SocialMediaContainer">
                <div className="socialMediaImgs">
                  <img src={facebook} alt="facebook" className="facebook" />

                </div>
                 <div className="socialMediaImgs">
                  <img src={instagram} alt="instagram" className="instagram" />
                </div>
               
                 <div className="socialMediaImgs">
                  <img src={linkedin} alt="linkedin" className="linkedin" />
                </div>

                <div className="socialMediaImgs">
                  <img src={email} alt="email" className="email" />
                </div>

              </div>
</div>  

        </div>
       
      </div>


<div className="rightBlock">
    <div className="rightUnderConteiner">
      <img src={rightimg1} alt="rightimg1" className="rightImgOne" />

<div  className="rightUpperBlock">
    <div className="csrBlock">
      <h2>CSR</h2>
      <p>
        რისამე შინაარსი, ჩამოყალიბებული წერილობით; 
        დაწერილი ან დაბეჭდილი თხზულება, ოფიციალური დეტალ...
      </p>

    </div>
 <img src={rightimg2} alt="rightimg2" className="rightImg" />
</div>
</div>

<div className="carierBlock">
  <h2>კარიერა</h2>
  <p>რისამე შინაარსი, ჩამოყალიბებული წერილობით; დაწერილი ან დაბეჭდილი 
    თხზულება, ოფიციალური დოკუმენტი
     და სხვა. ეს ნივთი დღეს ჩვენი ყოველდღიური 
     ცხოვრების განუყოფელი</p>
     <button>გაიგე მეტი</button>


</div>
   
      
    
      </div>
    </div>
    </div>
    </>
  )
}
export default LowerBlocks;
