import ObjectSelectionPanel from '../ObjectSelectionPanel';

export default function ObjectSelectionPanelExample() {
  //todo: remove mock functionality
  const mockItems = [
    { id: '1', name: 'Ad Account', subtitle: '123456789' },
    { id: '2', name: 'Ad Account', subtitle: '987654321' },
    { id: '3', name: 'Ad Account', subtitle: '112233445' },
    { id: '4', name: 'Ad Account', subtitle: '556677889' },
    { id: '5', name: 'Ad Account', subtitle: '445566778' },
  ];

  return (
    <div className="h-screen">
      <ObjectSelectionPanel
        title="Ad Accounts"
        count={3}
        items={mockItems}
        selectedIds={['1', '3']}
        onSelectionChange={(ids) => console.log('Selected:', ids)}
      />
    </div>
  );
}
