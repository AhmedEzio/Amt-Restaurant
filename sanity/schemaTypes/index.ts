import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './categoryType'
import { menuItemType } from './menuItemType'
import { restaurantSettingsType } from './restaurantSettingsType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, menuItemType, restaurantSettingsType],
}
