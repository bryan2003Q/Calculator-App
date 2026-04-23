import { useState } from 'react';

function Calculator({ onReturn }) {

    const [input, setInput] = useState('0');

    const clear = () => {
        setInput('0');
    };

    const deleteDigit = () => {
        if (input.length > 1) {
            setInput(input.slice(0, -1));
        } else {
            setInput('0');
        }
    };


    const inputDigit = (digit) => {
        if (input === '0') {
            setInput(digit);
        } else {
            setInput(input + digit);
        }
    };


    const addOperator = (op) => {

        if (input === '0' && op !== '-') return;

        const lastChar = input.slice(-1);


        if (['+', '-', '*', '/'].includes(lastChar)) {
            setInput(input.slice(0, -1) + op);
        } else {

            setInput(input + op);
        }
    };

    const calculeResult = () => {
        try {

            const result = new Function(`return ${input}`)();
            setInput(String(result));
        } catch (error) {
            setInput('Error');
        }
    };



    /* const calculeResult = () => {
        try {
            // eval resuelve la operación matemática escrita en el texto
            setInput(String(eval(input)));
        } catch (error) {
            setInput("Error");
        }
    };  */
    return (
        <div>
            <h2>Calculator</h2>

            {/* Pantalla para ver lo que escribimos */}
            <div style={{ border: '1px solid black', padding: '10px', marginBottom: '10px' }}>
                {input}
            </div>

            <table>
                <tbody>
                    <tr>

                        <td><button onClick={clear}>RESET</button></td>
                        <td><button onClick={deleteDigit}>DEL</button></td>
                    </tr>
                    <tr>
                        <td><button onClick={() => inputDigit('7')}>7</button></td>
                        <td><button onClick={() => inputDigit('8')}>8</button></td>
                        <td><button onClick={() => inputDigit('9')}>9</button></td>
                        <td><button onClick={() => addOperator('/')}>/</button></td>
                    </tr>
                    <tr>
                        <td><button onClick={() => inputDigit('4')}>4</button></td>
                        <td><button onClick={() => inputDigit('5')}>5</button></td>
                        <td><button onClick={() => inputDigit('6')}>6</button></td>
                        <td><button onClick={() => addOperator('*')}>*</button></td>
                    </tr>
                    <tr>
                        <td><button onClick={() => inputDigit('1')}>1</button></td>
                        <td><button onClick={() => inputDigit('2')}>2</button></td>
                        <td><button onClick={() => inputDigit('3')}>3</button></td>
                        <td><button onClick={() => addOperator('-')}>-</button></td>
                    </tr>
                    <tr>
                        <td><button onClick={() => inputDigit('0')}>0</button></td>
                        <td><button onClick={() => inputDigit('.')}>.</button></td>
                        <td><button onClick={calculeResult}>=</button></td>
                        <td><button onClick={() => addOperator('+')}>+</button></td>
                    </tr>
                </tbody>
            </table>

            <br />

            <button onClick={onReturn}>Back to Home</button>
        </div>
    );
}

export default Calculator;
