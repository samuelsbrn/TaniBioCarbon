import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Leaf, Wind, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { supabase } from '../lib/supabase';
import './Forms.css';

const KreditKarbon = () => {
    const [stats, setStats] = useState({ co2: 4.8, biomass: 3.8 });
    const [chartData, setChartData] = useState([
        { name: 'Okt 25', offset: 0.5 },
        { name: 'Nov 25', offset: 1.2 },
        { name: 'Des 25', offset: 2.1 },
        { name: 'Jan 26', offset: 2.8 },
        { name: 'Feb 26', offset: 3.5 },
        { name: 'Mar 26', offset: 4.8 },
    ]);

    useEffect(() => {
        // 1. Initial Fetch from carbon_records (Real-world data)
        const fetchRecords = async () => {
            const { data, error } = await supabase
                .from('carbon_records')
                .select('*')
                .order('created_at', { ascending: true });

            if (data && data.length > 0) {
                // Simplified mapping to chart format
                const formatted = data.map(record => ({
                    name: new Date(record.created_at).toLocaleDateString('id-ID', { month: 'short' }),
                    offset: parseFloat(record.co2_offset)
                }));
                setChartData(formatted);

                // Update total stats
                const total = data.reduce((acc, current) => acc + parseFloat(current.co2_offset), 0);
                setStats(s => ({ ...s, co2: total }));
            }
        };

        fetchRecords();

        // 2. Real-time Subscription
        const channel = supabase
            .channel('realtime_carbon')
            .on('postgres_changes', { event: 'INSERT', table: 'carbon_records', schema: 'public' }, (payload) => {
                console.log('Real-time Data Received:', payload.new);
                
                // Add new data point to chart and update total
                const newDataPoint = {
                    name: new Date(payload.new.created_at).toLocaleDateString('id-ID', { month: 'short' }),
                    offset: parseFloat(payload.new.co2_offset)
                };
                
                setChartData(prev => [...prev, newDataPoint]);
                setStats(prev => ({ 
                    ...prev, 
                    co2: prev.co2 + parseFloat(payload.new.co2_offset) 
                }));
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{ backgroundColor: 'var(--bg-card)', padding: '1rem', border: '1px solid var(--primary-color)', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ color: '#fff', marginBottom: '0.5rem', fontWeight: 'bold' }}>{label}</p>
                    <p style={{ color: 'var(--primary-color)' }}>Dihindari: {payload[0].value} Ton CO₂e</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="page-wrapper">
            <header className="page-header">
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="card-icon-wrapper" style={{ margin: '0 auto 1.5rem', backgroundColor: 'rgba(16, 185, 129, 0.2)' }}>
                            <Globe size={28} className="card-icon" />
                        </div>
                        <h1 className="page-title">Dasbor <span className="text-gradient">Kredit Karbon</span></h1>
                        <p className="page-subtitle">Visualisasi Real-time reduksi emisi CO₂ melalui platform TaniBioCarbon.</p>
                    </motion.div>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                        <motion.div className="card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <Leaf size={32} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />
                            <h3 style={{ fontSize: '2.5rem', margin: '0', background: 'linear-gradient(90deg, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                {stats.co2.toFixed(1)} Ton
                            </h3>
                            <p style={{ color: 'var(--text-muted)' }}>Total CO₂ Dihindari</p>
                        </motion.div>

                        <motion.div className="card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                            <Wind size={32} style={{ color: 'var(--secondary-color)', margin: '0 auto 1rem' }} />
                            <h3 style={{ fontSize: '2.5rem', margin: '0', color: 'var(--secondary-color)' }}>{stats.biomass.toFixed(1)} Ton</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Biomassa Tersertifikasi</p>
                        </motion.div>

                        <motion.div className="card text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                            <ShieldCheck size={32} style={{ color: '#3b82f6', margin: '0 auto 1rem' }} />
                            <h3 style={{ fontSize: '1.8rem', margin: '10px 0', color: '#3b82f6' }}>LIVE</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Terhubung ke Pasar Karbon</p>
                        </motion.div>
                    </div>

                    <motion.div className="card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Trajectori Real-time Penurunan Emisi</h3>
                        <div style={{ width: '100%', height: 400 }}>
                            <ResponsiveContainer>
                                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorOffset" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                    <XAxis dataKey="name" stroke="var(--text-muted)" />
                                    <YAxis stroke="var(--text-muted)" />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area type="monotone" dataKey="offset" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorOffset)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default KreditKarbon;
