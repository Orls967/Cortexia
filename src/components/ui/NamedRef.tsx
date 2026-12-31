import { loadIndex } from '../../data/registry';
import { useLoaded } from '../media/useLoaded';
import { EntityRef } from './EntityRef';

/** Link to a library entry that shows its name. The ID appears until the index is loaded. */
export function NamedRef({ id }: { id: string }) {
  const { data } = useLoaded('entity-index', loadIndex);
  return <EntityRef id={id} label={data?.byId.get(id)?.name ?? id} />;
}
