import { query } from '../../utils/db';
import { getUserFromEvent } from '../../utils/auth';

export const toggleCompletion = async (event: any) => {
  try {
    const user = getUserFromEvent(event);
    
    if (!user) {
      return {
        statusCode: 401,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Unauthorized' })
      };
    }

    const habitId = event.pathParameters?.id;
    
    if (!habitId) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Habit ID is required' })
      };
    }

    const habitCheck = await query(
      'SELECT id FROM habits WHERE id = $1 AND user_id = $2',
      [habitId, user.userId]
    );

    if (habitCheck.rows.length === 0) {
      return {
        statusCode: 404,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Habit not found' })
      };
    }

    const today = new Date().toISOString().split('T')[0];
    
    const existing = await query(
      'SELECT id FROM completions WHERE habit_id = $1 AND date = $2',
      [habitId, today]
    );

    if (existing.rows.length > 0) {
      await query(
        'DELETE FROM completions WHERE habit_id = $1 AND date = $2',
        [habitId, today]
      );
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ completed: false })
      };
    } else {
      await query(
        'INSERT INTO completions (habit_id, date) VALUES ($1, $2)',
        [habitId, today]
      );
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ completed: true })
      };
    }
  } catch (error) {
    console.error('Toggle completion error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
