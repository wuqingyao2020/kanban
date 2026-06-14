import { DndContext } from '@dnd-kit/core';
import { useKanban } from '../stores/useKanban';
import { Task } from './task';
import { KanbanGroup } from './kanbanGroup';
import { Button } from './ui/button';

export const Board = () => {
    const { boards, updateBoard, moveTask } = useKanban();
    const handleDragEnd = ({ active, over }) => {
        console.log('拖动结束', active, over);
        const { id } = active;
        const { gId, tId } = id.split('-');
        if (over && over.id !== gId) {
            moveTask(gId, over.id, tId);
        }
    };
    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div className="flex flex-row">
                {boards.map((board) => (
                    <div className="bg-blue-100 rounded m-2 p-2" key={board.groupId}>
                        <KanbanGroup title={board.groupName} groupId={board.groupId}>
                            <div className="flex flex-col">
                                <div className="font-bold mb-2">{board.groupName}</div>
                                <div>
                                    {board.tasks.map((task) => (
                                        <div key={task.id} className="bg-blue-200 rounded m-1 p-1">
                                            <Task
                                                title={task.title}
                                                id={`${board.groupId}-${task.id}`}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <Button
                                onClick={() => {
                                    updateBoard({
                                        groupId: board.groupId,
                                        groupName: board.groupName,
                                        tasks: [
                                            ...board.tasks,
                                            {
                                                id: `${board.tasks.length + 1}`,
                                                title: `任务${board.tasks.length + 1}`,
                                            },
                                        ],
                                    });
                                }}
                            >
                                创建任务
                            </Button>
                        </KanbanGroup>
                    </div>
                ))}
            </div>
        </DndContext>
    );
};
