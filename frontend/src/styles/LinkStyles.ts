import styled from "@emotion/styled";

export const GlitchText = styled.h1`
    font-size: 88px;
    font-weight: 800;
    letter-spacing: 8px;
    text-transform: uppercase;
    color: transparent;
    -webkit-text-stroke: 1px black;
    position: relative;
    text-align: center;
    
    &[data-text]::before,
    &[data-text]::after {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: 0;
        transition: .3s ease-out;
    }
    
    &:hover::before {
        color: #bb0000;
        -webkit-text-stroke: 1px black;
        transform: translate(12px, -12px);
    }

    &:hover::after {
        color: #77ffff;
        -webkit-text-stroke: 1px black;
        transform: translate(-24px, 24px);
    }
`;






