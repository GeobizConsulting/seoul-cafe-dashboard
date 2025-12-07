import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Coffee, MapPin, TrendingUp } from 'lucide-react';

const StatusSection = ({ analysis }) => {
    const { totalCafes, districtData, topDistricts } = analysis;

    const COLORS = ['#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF'];

    // Hardcoded data provided by user
    const dongData = [
        { name: '서교동', value: 586 },
        { name: '역삼1동', value: 466 },
        { name: '종로1.2.3.4가동', value: 385 },
        { name: '여의동', value: 340 },
        { name: '가산동', value: 307 },
        { name: '명동', value: 248 },
        { name: '연남동', value: 246 },
        { name: '가양1동', value: 244 },
        { name: '한강로동', value: 220 },
        { name: '신촌동', value: 219 },
        { name: '문정2동', value: 211 },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-500/20 rounded-lg">
                            <Coffee className="text-blue-400" size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">서울 내 총 카페 수</p>
                            <h3 className="text-2xl font-bold text-white">{totalCafes.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-purple-500/20 rounded-lg">
                            <MapPin className="text-purple-400" size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">서울 면적 대비 카페 밀집도 (개수/km²)</p>
                            <h3 className="text-2xl font-bold text-white">38.5</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-emerald-500/20 rounded-lg">
                            <TrendingUp className="text-emerald-400" size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">카페 최다 분포 지역 및 개수</p>
                            <h3 className="text-2xl font-bold text-white">
                                {dongData[0].name} <span className="text-base text-slate-400">({dongData[0].value}개)</span>
                            </h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h3 className="text-xl font-bold text-white mb-6">행정동별 카페 분포</h3>
                <div className="w-full overflow-x-auto pb-4">
                    <div className="h-[500px] w-[130%]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dongData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke="#94a3b8"
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                    interval={0}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    tick={{ fill: '#94a3b8' }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                                    itemStyle={{ color: '#94a3b8' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="value" name="카페 개수" radius={[4, 4, 0, 0]}>
                                    {dongData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatusSection;
