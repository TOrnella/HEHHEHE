export default function StatCard({ icon: Icon, label, value, color = 'rust' }) {
  const colorMap = {
    rust: 'bg-rust/10 text-rust',
    ember: 'bg-ember/10 text-ember',
    graphite: 'bg-graphite/10 text-graphite',
    green: 'bg-green-100 text-green-700',
    blue: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className="card flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colorMap[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-graphite/60">{label}</p>
        <p className="text-2xl font-bold text-ink">{value}</p>
      </div>
    </div>
  );
}
