import React from 'react';
import { CSVLink } from 'react-csv';

function ExportCSV({ data }) {
    const headers = [
        { label: 'Pickup', key: 'pickupAddress' },
        { label: 'Delivery', key: 'deliveryAddress' },
        { label: 'Status', key: 'status' },
        { label: 'Payment', key: 'payment' }
    ];

    return (
        <CSVLink data={data} headers={headers} filename={'parcels_report.csv'}>
            <button style={{ marginTop: '20px', backgroundColor: '#fc6514', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px' }}>
                Export CSV
            </button>
        </CSVLink>
    );
}

export default ExportCSV;

