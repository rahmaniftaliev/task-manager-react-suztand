import React from 'react';


const TaskForm = ({ addTask }: { addTask: (title: string, description: string) => void }) => {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim() && description.trim()) {
            addTask(title, description);
            setTitle('');
            setDescription('');
        }
    };

    return (<form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />

        <input
            type="text"
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
    </form>);
}   

export default TaskForm;