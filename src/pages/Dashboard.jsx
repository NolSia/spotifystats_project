import { useEffect } from 'react';
import { Music, Clock, Users, ArrowUpRight } from 'lucide-react';
import Header from '../components/Header.jsx';
import StatCard from '../components/StatCard.jsx';
import TopArtistsChart from '../components/TopArtistsChart.jsx';
import ListeningChart from '../components/ListeningChart.jsx';
import GenreChart from '../components/GenreChart.jsx';
import Heatmap from '../components/Heatmap.jsx';
import RecentlyPlayed from '../components/RecentlyPlayed.jsx';
import InsightsCards from '../components/InsightsCards.jsx';
import { fetchSpotifyHistory } from '../lib/supabase.js';

const stats = [
  {
    label: 'Total listening hours',
    value: '348h',
    trend: '+18%',
    trendLabel: 'High activity',
    icon: Clock,
  },
  {
    label: 'Songs played',
    value: '1,254',
    trend: '+12%',
    trendLabel: 'More than avg',
    icon: Music,
  },
  {
    label: 'Artists listened to',
    value: '183',
    trend: '+9%',
    trendLabel: 'Discovery boost',
    icon: Users,
  },
  {
    label: 'Skip rate',
    value: '14%',
    trend: '-4%',
    trendLabel: 'Better retention',
    icon: ArrowRightUp,
  },
];

function Dashboard() {
  useEffect(() => {
    async function loadHistory() {
      try {
        const data = await fetchSpotifyHistory();
        console.log('Spotify history sample', data?.slice(0, 5));
      } catch (error) {
        console.error('Supabase query failed', error.message);
      }
    }
    loadHistory();
  }, []);

  return (
    <div className="space-y-6">
      <Header />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard
                key={item.label}
                icon={item.icon}
                label={item.label}
                value={item.value}
                trend={item.trend}
                trendLabel={item.trendLabel}
              />
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
            <TopArtistsChart />
            <GenreChart />
          </div>

          <ListeningChart />

          <RecentlyPlayed />
        </div>

        <aside className="space-y-6">
          <Heatmap />
          <InsightsCards />
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;
