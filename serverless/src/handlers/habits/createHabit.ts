import { query, initDB } from '../../utils/db';
import { getUserFromEvent } from '../../utils/auth';

export const createHabit = async (event: any) => {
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
    
    const { name } = JSON.parse(event.body);
    
    if (!name || name.trim() === '') {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Habit name is required' })
      };
    }

    const result = await query(
      'INSERT INTO habits (user_id, name) VALUES ($1, $2) RETURNING id, name, created_at',
      [user.userId, name.trim()]
    );

    const habit = result.rows[0];

    return {
      statusCode: 201,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ 
        habit: { 
          ...habit, 
          streak: 0, 
          completed_today: false 
        } 
      })
    };
  } catch (error) {
    console.error('Create habit error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
