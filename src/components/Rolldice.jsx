import { useState } from "react";
import styled from "styled-components";

const Rolldice = ({currentDice,rollDice})=>{

    return <DiceContainer>
        <div className="dice" onClick={rollDice}>
            <img src={`/images/dice/dice_${currentDice}.png`} alt="dice 1"></img>
        </div>
        <p>Click on Dice to roll</p>

    </DiceContainer>

}
export default Rolldice;

const DiceContainer = styled.div`

display: flex;
margin-top: 48px;
flex-direction: column;
align-items: center;
p{
    font-size:24px;

}
.dice{
    cursor: pointer;
}

    
`;