import { query, initDB } from '../../utils/db';
import { getUserFromEvent } from '../../utils/auth';

function calculateStreak(sortedDates: string[]): number {
  if (sortedDates.length === 0) return 0;
  
  let streak = 0;
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const dateStr of sortedDates) {
    const completionDate = new Date(dateStr);
    completionDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (currentDate.getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === streak) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export const getHabits = async (event: any) => {
  try {
    const user = getUserFromEvent(event);
    
    if (!user) {
      return {
        statusCode: 401,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Unauthorized' })
      };
    }

    await initDB();
    
    const today = new Date().toISOString().split('T')[0];
    
    const habitsResult = await query(
      'SELECT id, name, created_at FROM habits WHERE user_id = $1 ORDER BY created_at DESC',
      [user.userId]
    );

    const habits = await Promise.all(
      habitsResult.rows.map(async (habit) => {
        const completionsResult = await query(
          'SELECT date FROM completions WHERE habit_id = $1 ORDER BY date DESC',
          [habit.id]
        );
        
        const dates = completionsResult.rows.map((c) => c.date);
        const completedToday = dates.includes(today);
        const streak = calculateStreak(dates);

        return {
          ...habit,
          streak,
          completed_today: completedToday,
        };
      })
    );

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ habits })
    };
  } catch (error) {
    console.error('Get habits error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
