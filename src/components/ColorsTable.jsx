import { colorsData } from '../data/colors';

const ColorsTable = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
                🎨 Таблиця кольорів
            </h2>

            <div style={{ overflowX: 'auto' }}>
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    borderRadius: '8px',
                    overflow: 'hidden'
                }}>
                    <thead>
                    <tr style={{ backgroundColor: '#f0f0f0' }}>
                        <th style={headerStyle}>Колір</th>
                        <th style={headerStyle}>Назва</th>
                        <th style={headerStyle}>HEX</th>
                        <th style={headerStyle}>RGB</th>
                    </tr>
                    </thead>
                    <tbody>
                    {colorsData.map((color, index) => (
                        <tr key={index} style={{
                            backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9f9f9',
                            transition: 'background-color 0.3s'
                        }}>
                            <td style={cellStyle}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    backgroundColor: color.hex,
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    margin: '0 auto'
                                }} />
                            </td>
                            <td style={cellStyle}>{color.name}</td>
                            <td style={cellStyle}>
                                <code style={{
                                    backgroundColor: '#f0f0f0',
                                    padding: '2px 6px',
                                    borderRadius: '4px'
                                }}>
                                    {color.hex}
                                </code>
                            </td>
                            <td style={cellStyle}>{color.rgb}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
                Всього кольорів: {colorsData.length}
            </p>
        </div>
    );
};

const headerStyle = {
    padding: '12px',
    textAlign: 'center',
    borderBottom: '2px solid #ddd',
    fontWeight: 'bold'
};

const cellStyle = {
    padding: '12px',
    textAlign: 'center',
    borderBottom: '1px solid #eee'
};

export default ColorsTable;