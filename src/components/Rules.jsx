import styled from "styled-components";
const Rules = () =>{
    return (
        <RulesContainer>
            <h2>How to play dice game</h2>
            <div className="text">
            <p>Select any Number</p>
            <p>after click on dice if selected number is equal to dice number you wil get sme point as dice {""}</p>
            <p>if you get wrong guess then 2 point will be deducted</p>
            </div>
        </RulesContainer>
    )
}
export default Rules;

const RulesContainer = styled.div`
background-color: #FBF1F1 ;
padding: 20px 20px 20px 20px;
max-width: 800px;
margin-top: 40px;
margin:0 auto;
padding:20px;
border-radius: 10px;

h2{
    font-size: 24px;
    font-weight: bold;
}
.text{
    margin-top: 24px;

}
    
`;