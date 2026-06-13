import { useKanban } from '../stores/useKanban';
import { Button } from '../components/ui/button';

export const Board = () => {
    const { boards, createBoard } = useKanban();
    return (
        <div className="bg-gray-100 min-h-screen p-4">
            {boards.map((board) => (
                <div key={board.id}>{board.title}</div>
            ))}
            <Button
                variant="destructive"
                onClick={() => createBoard({ id: Date.now().toString(), title: '新看板' })}
            >
                创建看板
            </Button>
        </div>
    );
};
