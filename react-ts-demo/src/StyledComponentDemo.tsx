import React,{FC} from 'react'
import styled from 'styled-components'
import { css } from 'styled-components'

type ButtonPropsType = {
    primary?: boolean
}
const Button = styled.button<ButtonPropsType>`
    background-color: #007bff;
    color: #fff;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
    ${({ primary }) =>
        primary &&
        css`
            background-color: red;
            color: white;
        `}
`

const Container = styled.div`
    text-align: center;
`

const StyledComponentDemo: FC = () => {
    return(
        <div>
            <h1>StyledComponentDemo</h1>
            <Container>
                <Button>Normal Button</Button>
                <Button primary>Primary Button</Button>
            </Container>
        </div>
    )
}

export default StyledComponentDemo;