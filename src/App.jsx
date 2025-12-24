import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import { students } from './data/students';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [view, setView] = useState('list');

    const handleStudentClick = (student) => {
        setSelectedStudent(student);
        setView('detail');
    };

    const handleBackToList = () => {
        setSelectedStudent(null);
        setView('list');
    };

    return (
        <div className="App">
            {/* Навигационная панель */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
                <div className="container">
                    <button
                        className="navbar-brand btn btn-link text-white text-decoration-none p-0"
                        onClick={handleBackToList}
                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                        <i className="bi bi-mortarboard-fill me-2"></i>
                        Student Catalog SPA
                    </button>
                    <div className="navbar-nav ms-auto">
                        <span className="nav-item nav-link text-white">
                            <i className="bi bi-people me-1"></i>
                            Всего студентов: {students.length}
                        </span>
                    </div>
                </div>
            </nav>

            {/* Основной контент */}
            <main className="py-4">
                {view === 'list' ? (
                    <StudentList
                        students={students}
                        onStudentClick={handleStudentClick}
                    />
                ) : (
                    <StudentDetail
                        student={selectedStudent}
                        onBack={handleBackToList}
                    />
                )}
            </main>

            {/* Футер */}
            <footer className="bg-dark text-white py-4 mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <h5>Student Catalog SPA</h5>
                            <p className="mb-0">React + Bootstrap приложение для управления каталогом студентов</p>
                        </div>
                        <div className="col-md-6 text-end">
                            <p className="mb-0">
                                <i className="bi bi-code me-2"></i>
                                Разработано с использованием React функциональных компонентов и хуков
                            </p>
                        </div>
                    </div>
                    <hr className="bg-light my-3" />
                    <div className="text-center">
                        <small>
                            &copy; {new Date().getFullYear()} Student Catalog. Все данные являются демонстрационными.
                        </small>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;