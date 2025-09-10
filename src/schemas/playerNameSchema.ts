import * as z from 'zod';

const nameSchema = z.object ({
    player1 : z.string().min(2, 'min 2 characters').max(12, 'max 12 characters'),
    player2 : z.string().min(2, 'min 2 characters').max(12, 'max 12 characters'),
})
export default nameSchema;