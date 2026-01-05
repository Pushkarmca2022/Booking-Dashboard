import React from 'react';

const StatsCard = ({ title, value, trend, trendUp, subText }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col justify-between h-full">
            <div>
                <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
                <div className="text-3xl font-bold text-gray-900">{value}</div>
            </div>
            {trend && (
                <div className={`flex items-center mt-4 text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
                    <span>{trend}</span>
                    <span className="ml-1 text-gray-400 font-normal">{subText}</span>
                </div>
            )}
            {!trend && subText && (
                <div className="mt-4 text-sm text-gray-400">
                    {subText}
                </div>
            )}
        </div>
    );
};

export default StatsCard;
