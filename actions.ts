
import { createAction, props } from '@ngrx/store';

export const readNow = createAction('[Item] Read Now', props<{ item: any }>());
