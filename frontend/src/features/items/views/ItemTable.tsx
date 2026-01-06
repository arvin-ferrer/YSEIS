import type { ItemPopulated as Item } from '@schemas/itemSchema';
import { Badge } from '@/components/ui/badge';

type Props = {
  items: Item[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onBorrow: (item: Item) => void;
  selectedItems: Set<string>;
  onToggleSelection: (itemId: string) => void;
  onToggleAll: () => void;
  showCheckboxes: boolean;
};

export function ItemTable({ items, currentPage, totalPages, onPageChange, onBorrow, selectedItems, onToggleSelection, onToggleAll, showCheckboxes }: Props) {
  const getPageNumbers = () => {
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="bg-card rounded shadow">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
        <thead className="bg-muted">
          <tr>
            {showCheckboxes && (
              <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <input
                  type="checkbox"
                  className="rounded"
                  checked={items.filter(item => item.status === 'available').every(item => selectedItems.has(item.id!))}
                  onChange={onToggleAll}
                />
              </th>
            )}
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Asset</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Quantity</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Custodian</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
            <th className="px-3 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">Action</th>
          </tr>
        </thead>
        <tbody className="bg-card divide-y divide-border">
          {items.map(item => {
            const isAvailable = item.status === 'available';
            const itemId = item.id!;
            const isSelected = selectedItems.has(itemId);
            const typeLower = (item.type || '').toLowerCase();
            const typeVariant: 'info' | 'warning' | 'default' = typeLower.includes('suppl')
              ? 'info'
              : typeLower.includes('prop')
                ? 'warning'
                : 'default';

            return (
              <tr key={itemId}>
                {showCheckboxes && (
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelection(itemId)}
                      disabled={!isAvailable}
                      className="rounded"
                    />
                  </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3">
                  <img src={item.avatar} alt="" className="w-10 h-10 rounded object-cover" />
                  <div>
                    <div className="text-sm font-medium text-foreground">{item.name}</div>
                    <div className="text-xs text-muted-foreground">{item.location ?? ''}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{item.quantity}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant={typeVariant} className="font-medium text-[11px] px-3 py-1">
                    {item.type}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                  {typeof item.custodian === 'object'
                    ? item.custodian?.name ?? item.custodian?.email ?? '—'
                    : item.custodian ?? '—'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {item.status === 'available' ? (
                    <Badge variant="success" className="text-xs font-semibold px-3 py-1">Available</Badge>
                  ) : (
                    <Badge variant="destructive" className="text-xs font-semibold px-3 py-1">Unavailable</Badge>
                  )}
                </td>
                <td className="px-3 py-4 whitespace-nowrap text-center text-sm font-medium">
                  <button
                    type="button"
                    disabled={!isAvailable}
                    className={`px-3 py-1 rounded font-semibold transition-opacity ${
                      isAvailable
                        ? 'bg-primary text-primary-foreground hover:opacity-90'
                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                    onClick={() => isAvailable && onBorrow(item)}
                  >
                    Borrow
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 py-4 border-t border-border">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>

          {getPageNumbers().map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-1 rounded ${
                currentPage === page
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default ItemTable;
