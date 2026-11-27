import Link from 'next/link';
import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';

const BacktohomeBtn = () => {
    return (
        <div className='flex justify-center'>
            <Link href='/'>
                <button className="mt-2 inline-flex items-center gap-2 text-white text-sm">
                    <FiArrowLeft className="h-4 w-4" />
                    Back to home
                </button>
            </Link>
        </div>
    );
};

export default BacktohomeBtn;