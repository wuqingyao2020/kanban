import { create } from 'zustand';

type Task = {
    id: string | number;
    title: string;
};

interface Board {
    groupId: string;
    groupName: string;
    tasks: Task[];
}

export const useKanban = create<{
    boards: Board[];
    createBoard: (board: Board) => void;
    updateBoard: (board: Board) => void;
    moveTask: (fromGroupId: string, toGroupId: string, taskId: string | number) => void;
}>((set) => ({
    boards: [],
    createBoard: (board) => set((state) => ({ boards: [...state.boards, board] })),
    updateBoard: (updatedBoard) =>
        set((state) => ({
            boards: state.boards.map((board) =>
                board.groupId === updatedBoard.groupId ? updatedBoard : board
            ),
        })),
    moveTask: (fromGroupId, toGroupId, taskId) =>
        set((state) => ({
            boards: state.boards.map((board) => {
                if (board.groupId === fromGroupId) {
                    return {
                        ...board,
                        tasks: board.tasks.filter((task) => task.id !== taskId),
                    };
                }
                if (board.groupId === toGroupId) {
                    return {
                        ...board,
                        tasks: [...board.tasks, { id: taskId, title: `任务${taskId}` }],
                    };
                }
                return board;
            }),
        })),
}));
