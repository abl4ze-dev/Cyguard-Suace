import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Scan, Bug, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import StatCard from '../components/ui-custom/StatCard';
import ThreatChart from '../components/dashboard/ThreatChart';
import RecentScans from '../components/dashboard/RecentScans';
import AlertsList from '../components/dashboard/AlertsList';
import ProtectionStatus from '../components/dashboard/ProtectionStatus';
import NeonButton from '../components/ui-custom/NeonButton';

export default function Dashboard() {
  const { data: scans = [] } = useQuery({ queryKey: ['allScans'], queryFn: () => base44.entities.ScanResult.list('-created_date', 100) });
  const { data: alerts = [] } = useQuery({ queryKey: ['allAlerts'], queryFn: () => base44.entities.ThreatAlert.list('-created_date', 100) });
  const totalScans = scans.length;
  const threatsDetected = scans.filter(s => s.status === 'danger' || s.status === 'warning').length;
  const activeAlerts = alerts.filter(a => !a.resolved).length;
  const safeScans = scans.filter(s => s.status === 'safe').length;
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div><h1 className="text-2xl md:text-3xl font-bold text-foreground">Security Dashboard</h1><p className="text-muted-foreground mt-1">Real-time threat monitoring & analytics</p></div>
          <Link to="/scan"><NeonButton size="md"><Scan className="w-4 h-4" />New Scan<ArrowRight className="w-4 h-4" /></NeonButton></Link>
        </div>
      </motion.div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Scan} label="Total Scans" value={totalScans} trend="+12% this week" trendUp={true} delay={0} />
        <StatCard icon={Bug} label="Threats Found" value={threatsDetected} trend="-5% this week" trendUp={false} delay={0.1} />
        <StatCard icon={Shield} label="Active Alerts" value={activeAlerts} delay={0.2} />
        <StatCard icon={Eye} label="Safe Scans" value={safeScans} trend="98% safe rate" trendUp={true} delay={0.3} />
      </div>
      <div className="grid lg:grid-cols-3 gap-6 mb-8"><ThreatChart /><ProtectionStatus /></div>
      <div className="grid md:grid-cols-2 gap-6"><RecentScans /><AlertsList /></div>
    </div>
  );
}
