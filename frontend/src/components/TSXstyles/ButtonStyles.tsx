import styled from "@emotion/styled";

interface GetDataButtonProps {
    loading?: boolean;
}

export const GetDataButtonStyle = styled.button<GetDataButtonProps>`
    padding: 0.5rem 1rem;
    font-size: 1rem;
    background-color: #0059b3ff;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: ${(props) => (props.loading ? 'not-allowed' : 'pointer')};
    opacity: ${(props) => (props.loading ? 0.7 : 1)};
    transition: opacity 0.2s;

    &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
  }
`

