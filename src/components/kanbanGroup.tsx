import { useDroppable } from '@dnd-kit/core';
import React from 'react';

interface KanbanGroupProps extends React.PropsWithChildren {
    groupId?: string;
    title: string;
}

export const KanbanGroup = (props: KanbanGroupProps) => {
    const { setNodeRef } = useDroppable({
        id: props.groupId || 'kanban-group',
    });
    return (
        <div ref={setNodeRef}>
            <div className="font-bold mb-2">{props.children}</div>
        </div>
    );
};
