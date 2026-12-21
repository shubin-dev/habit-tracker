import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaCheck, FaEdit } from 'react-icons/fa';
import styles from './HabitList.module.scss';
import HabitButton from '../HabitButton';
import { Habit } from '../../types/habits';

interface HabitListProps {
  habits: Habit[];
  onMark: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const TrashIcon = FaTrash as React.ComponentType;
const CheckIcon = FaCheck as React.ComponentType;
const EditIcon = FaEdit as React.ComponentType;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
  exit: {
    opacity: 0,
    x: -100,
    transition: { duration: 0.3 },
  },
};

const HabitList: React.FC<HabitListProps> = ({ habits, onMark, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleEditStart = (habit: Habit) => {
    setEditingId(habit.id);
    setEditValue(habit.name);
  };

  const handleEditSave = (id: number) => {
    if (editValue.trim()) {
      onEdit(id, editValue.trim());
    }
    setEditingId(null);
    setEditValue('');
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: number) => {
    if (e.key === 'Enter') {
      handleEditSave(id);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <motion.div
      className={styles.habitContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {habits.map((habit) => (
        <motion.div
          key={habit.id}
          className={styles.habitCard}
          variants={itemVariants}
          layout
          whileHover={{ scale: editingId === habit.id ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          exit="exit"
        >
          {editingId === habit.id ? (
            <div className={styles.editContainer}>
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, habit.id)}
                className={styles.editInput}
                autoFocus
              />
              <div className={styles.editActions}>
                <button
                  type="button"
                  onClick={() => handleEditSave(habit.id)}
                  className={styles.saveEditButton}
                >
                  Сохранить
                </button>
                <button
                  type="button"
                  onClick={handleEditCancel}
                  className={styles.cancelEditButton}
                >
                  Отменить
                </button>
              </div>
            </div>
          ) : (
            <span
              className={styles.habitName}
              onDoubleClick={() => handleEditStart(habit)}
              title="Двойной клик для редактирования"
            >
              {habit.name} <EditIcon />
            </span>
          )}

          <span className={styles.habitProgress}>Прогресс: {habit.progress}%</span>
          <div className={styles.buttonGroup}>
            <HabitButton
              text="Удалить"
              icon={<TrashIcon />}
              onClick={() => onDelete(habit.id)}
              className={styles.deleteButton}
            />
            <HabitButton
              text="Отметить выполнение"
              icon={<CheckIcon />}
              onClick={() => onMark(habit.id)}
              className={styles.habitButton}
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HabitList;
