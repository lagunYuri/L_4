// script.js - Лабораторная работа 3: Асинхронный JavaScript

function getSortedPostsWithCallback(callback) {
    console.log('Callback: Запрос постов');
    
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
            return response.json();
        })
        .then(posts => {
            const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
            console.log(`Callback: Получено ${posts.length} постов, отсортировано по длине title`);
            callback(null, sortedPosts.slice(0, 3));
        })
        .catch(error => {
            console.error('Callback error:', error);
            callback(error, null);
        });
}

function getSortedCommentsWithCallback(callback) {
    console.log('Callback: Запрос комментариев');
    
    fetch('https://jsonplaceholder.typicode.com/comments')
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
            return response.json();
        })
        .then(comments => {
            const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
            console.log(`Callback: Получено ${comments.length} комментариев, отсортировано по имени`);
            callback(null, sortedComments.slice(0, 3));
        })
        .catch(error => {
            console.error('Callback error:', error);
            callback(error, null);
        });
}

function getFilteredUsersWithPromise() {
    console.log('Promise: Запрос пользователей');
    
    return new Promise((resolve, reject) => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
                return response.json();
            })
            .then(users => {
                const filteredUsers = users.map(user => ({
                    id: user.id,
                    name: user.name,
                    username: user.username,
                    email: user.email,
                    phone: user.phone
                }));
                console.log(`Promise: Получено ${users.length} пользователей, отфильтрованы поля`);
                resolve(filteredUsers.slice(0, 3));
            })
            .catch(error => {
                console.error('Promise error:', error);
                reject(error);
            });
    });
}

function getFilteredTodosWithPromise() {
    console.log('Promise: Запрос задач');
    
    return new Promise((resolve, reject) => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
                return response.json();
            })
            .then(todos => {
                const filteredTodos = todos.filter(todo => !todo.completed);
                console.log(`Promise: Получено ${todos.length} задач, ${filteredTodos.length} невыполненных`);
                resolve(filteredTodos.slice(0, 3));
            })
            .catch(error => {
                console.error('Promise error:', error);
                reject(error);
            });
    });
}

async function getSortedPostsAsync() {
    console.log('Async/Await: Запрос постов');
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        
        const posts = await response.json();
        const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
        console.log(`Async/Await: Получено ${posts.length} постов, отсортировано по длине title`);
        return sortedPosts.slice(0, 3);
    } catch (error) {
        console.error('Async/Await error:', error);
        throw error;
    }
}

async function getSortedCommentsAsync() {
    console.log('Async/Await: Запрос комментариев');
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        
        const comments = await response.json();
        const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
        console.log(`Async/Await: Получено ${comments.length} комментариев, отсортировано по имени`);
        return sortedComments.slice(0, 3);
    } catch (error) {
        console.error('Async/Await error:', error);
        throw error;
    }
}

async function getFilteredUsersAsync() {
    console.log('Async/Await: Запрос пользователей');
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        
        const users = await response.json();
        const filteredUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
        console.log(`Async/Await: Получено ${users.length} пользователей, отфильтрованы поля`);
        return filteredUsers.slice(0, 3);
    } catch (error) {
        console.error('Async/Await error:', error);
        throw error;
    }
}

async function getFilteredTodosAsync() {
    console.log('Async/Await: Запрос задач');
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        
        const todos = await response.json();
        const filteredTodos = todos.filter(todo => !todo.completed);
        console.log(`Async/Await: Получено ${todos.length} задач, ${filteredTodos.length} невыполненных`);
        return filteredTodos.slice(0, 3);
    } catch (error) {
        console.error('Async/Await error:', error);
        throw error;
    }
}

function displayResults(sectionId, data) {
    const section = document.getElementById(sectionId);
    section.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
}

function runCallbackDemo() {
    console.log('=== Демонстрация Callbacks ===');
    
    getSortedPostsWithCallback((error, posts) => {
        if (error) {
            console.error('Ошибка в Callback posts:', error);
            displayResults('callback-posts', { error: error.message });
        } else {
            displayResults('callback-posts', posts);
        }
    });
    
    getSortedCommentsWithCallback((error, comments) => {
        if (error) {
            console.error('Ошибка в Callback comments:', error);
            displayResults('callback-comments', { error: error.message });
        } else {
            displayResults('callback-comments', comments);
        }
    });
}

function runPromiseDemo() {
    console.log('=== Демонстрация Promises ===');
    
    getFilteredUsersWithPromise()
        .then(users => displayResults('promise-users', users))
        .catch(error => {
            console.error('Ошибка в Promise users:', error);
            displayResults('promise-users', { error: error.message });
        });
    
    getFilteredTodosWithPromise()
        .then(todos => displayResults('promise-todos', todos))
        .catch(error => {
            console.error('Ошибка в Promise todos:', error);
            displayResults('promise-todos', { error: error.message });
        });
}

async function runAsyncDemo() {
    console.log('=== Демонстрация Async/Await ===');
    
    try {
        const posts = await getSortedPostsAsync();
        displayResults('async-posts', posts);
    } catch (error) {
        console.error('Ошибка в Async posts:', error);
        displayResults('async-posts', { error: error.message });
    }
    
    try {
        const comments = await getSortedCommentsAsync();
        displayResults('async-comments', comments);
    } catch (error) {
        console.error('Ошибка в Async comments:', error);
        displayResults('async-comments', { error: error.message });
    }
    
    try {
        const users = await getFilteredUsersAsync();
        displayResults('async-users', users);
    } catch (error) {
        console.error('Ошибка в Async users:', error);
        displayResults('async-users', { error: error.message });
    }
    
    try {
        const todos = await getFilteredTodosAsync();
        displayResults('async-todos', todos);
    } catch (error) {
        console.error('Ошибка в Async todos:', error);
        displayResults('async-todos', { error: error.message });
    }
}

function runAllDemos() {
    console.clear();
    console.log('🚀 Запуск всех демонстраций');
    
    runCallbackDemo();
    runPromiseDemo();
    runAsyncDemo();
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Страница загружена. Готов к работе с JSONPlaceholder API');
    
    const consoleOutput = document.getElementById('console-output');
    
    const originalLog = console.log;
    const originalError = console.error;
    
    console.log = function(...args) {
        originalLog.apply(console, args);
        const message = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' ');
        const div = document.createElement('div');
        div.textContent = 'LOG: ' + message;
        div.style.color = '#00ff00';
        consoleOutput.appendChild(div);
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    };
    
    console.error = function(...args) {
        originalError.apply(console, args);
        const message = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' ');
        const div = document.createElement('div');
        div.textContent = 'ERROR: ' + message;
        div.style.color = '#ff4444';
        consoleOutput.appendChild(div);
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    };
});