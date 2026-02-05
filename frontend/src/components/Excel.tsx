import React from "react";

export const Excel = (props) => {
    const { headers, initialData: data } = props;
    return (
        <table>
            <thead>
                <tr>
                    {headers.map((title, idx) => <th key={idx}>{title}</th>)}
                </tr>
            </thead>
            <tbody>
                {data.map((row, idx) => (
                    <tr key={idx}>
                        {row.map((cell, idx) => (
                            <td key={idx}>{cell}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}