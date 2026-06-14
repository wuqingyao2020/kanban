import { useKanban } from '../stores/useKanban';
import { Button } from '../components/ui/button';
import { Board } from '../components/board';

export const BoardPage = () => {
    const { boards, createBoard } = useKanban();
    return (
        <div>
            <Board />
            <Button
                variant="destructive"
                onClick={() =>
                    createBoard({
                        groupId: `${boards.length + 1}`,
                        groupName: `看板${boards.length + 1}`,
                        tasks: [],
                    })
                }
            >
                创建分组
            </Button>
        </div>
    );
};
