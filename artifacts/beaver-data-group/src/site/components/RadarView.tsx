import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import type { DimensionScore } from '@workspace/api-client-react';

const SHORT: Record<string, string> = { 'Intelligence artificielle': 'IA', 'Business Intelligence': 'BI', 'Qualité des données': 'Qualité', 'Mesure de la valeur': 'Valeur' };

export default function RadarView({ data }: { data: DimensionScore[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data.map((d) => ({ ...d, name: SHORT[d.dimension] ?? d.dimension }))} outerRadius="68%">
        <PolarGrid stroke="#2a4a6c" />
        <PolarAngleAxis dataKey="name" tick={{ fill: '#d5e0ec', fontSize: 12.5 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar dataKey="score" stroke="#9db6ff" strokeWidth={2} fill="#245bff" fillOpacity={0.5} isAnimationActive={false} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
