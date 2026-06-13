import { create } from 'zustand';

interface Board {
    id: string;
    title: string;
    // 其他属性
}

export const useKanban = create<{ boards: Board[]; createBoard: (board: Board) => void }>(
    (set) => ({
        boards: [],
        createBoard: (board) => set((state) => ({ boards: [...state.boards, board] })),
    })
);
