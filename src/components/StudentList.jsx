import React, { useState } from 'react';
import PropTypes from 'prop-types';
import StudentCard from './StudentCard';

const StudentList = ({ students, onStudentClick }) => {
    const [visibleCount, setVisibleCount] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterGroup, setFilterGroup] = useState('all');
    const [sortBy, setSortBy] = useState('name');

    // Получаем уникальные группы
    const groups = ['all', ...new Set(students.map(student => student.group))];

    // Фильтрация и сортировка
    const filteredStudents = students
        .filter(student => {
            const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.email.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesGroup = filterGroup === 'all' || student.group === filterGroup;
            return matchesSearch && matchesGroup;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'gpa':
                    return b.gpa - a.gpa;
                case 'year':
                    return b.year - a.year;
                case 'name':
                default:
                    return a.fullName.localeCompare(b.fullName);
            }
        });

    const visibleStudents = filteredStudents.slice(0, visibleCount);

    const loadMore = () => {
        setVisibleCount(prev => prev + 10);
    };

    return (
        <div className="container mt-4">
            {/* Заголовок */}
            <div className="row mb-4">
                <div className="col">
                    <h1 className="display-5 text-primary">
                        <i className="bi bi-people-fill me-3"></i>
                        Каталог студентов
                    </h1>
                    <p className="text-muted">Найдено студентов: {filteredStudents.length}</p>
                </div>
            </div>

            {/* Фильтры и поиск */}
            <div className="row mb-4">
                <div className="col-md-6 mb-3">
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="bi bi-search"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Поиск по имени или email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <select
                        className="form-select"
                        value={filterGroup}
                        onChange={(e) => setFilterGroup(e.target.value)}
                    >
                        <option value="all">Все группы</option>
                        {groups.filter(g => g !== 'all').map(group => (
                            <option key={group} value={group}>{group}</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-3 mb-3">
                    <select
                        className="form-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="name">По имени</option>
                        <option value="gpa">По GPA (высокий)</option>
                        <option value="year">По курсу (старшие)</option>
                    </select>
                </div>
            </div>

            {/* Карточки студентов */}
            <div className="row">
                {visibleStudents.length > 0 ? (
                    visibleStudents.map(student => (
                        <StudentCard
                            key={student.id}
                            student={student}
                            onClick={onStudentClick}
                        />
                    ))
                ) : (
                    <div className="col-12">
                        <div className="alert alert-info text-center">
                            <i className="bi bi-info-circle me-2"></i>
                            Студенты не найдены. Попробуйте изменить фильтры.
                        </div>
                    </div>
                )}
            </div>

            {/* Кнопка "Показать ещё" */}
            {visibleCount < filteredStudents.length && (
                <div className="text-center mt-5 mb-5">
                    <button
                        className="btn btn-primary btn-lg px-5"
                        onClick={loadMore}
                    >
                        <i className="bi bi-arrow-down-circle me-2"></i>
                        Показать ещё ({filteredStudents.length - visibleCount})
                    </button>
                </div>
            )}

            {/* Сообщение о конце списка */}
            {visibleCount >= filteredStudents.length && filteredStudents.length > 0 && (
                <div className="alert alert-success text-center mt-4">
                    <i className="bi bi-check-circle me-2"></i>
                    Показаны все {filteredStudents.length} студентов
                </div>
            )}
        </div>
    );
};

StudentList.propTypes = {
    students: PropTypes.array.isRequired,
    onStudentClick: PropTypes.func.isRequired
};

export default StudentList;