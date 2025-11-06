# 📝 ToDo App avec Redux Toolkit

## 🚀 Description

Cette application permet de gérer une liste de tâches (**ToDo List**) en utilisant **React** et **Redux Toolkit** pour la gestion d’état globale.

L’utilisateur peut :

* Ajouter une nouvelle tâche
* Modifier une tâche
* Marquer une tâche comme terminée / non terminée
* Filtrer les tâches (toutes / terminées / non terminées)

---

## 🧩 Structure du projet

```
src/
├── index.js
├── App.js
├── App.css
│
├── redux/
│   ├── store.js
│   └── taskSlice.js
│
└── components/
    ├── AddTask.js
    ├── ListTask.js
    └── Task.js
```

---

## ⚙️ Installation

1. **Cloner le projet**

   ```bash
   git clone <URL_DU_PROJET>
   cd redux-todo
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Lancer l’application**

   ```bash
   npm start
   ```

---

## 🧠 Fichiers principaux

### 🔹 `redux/taskSlice.js`

```js
import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],
    filter: "all",
  },
  reducers: {
    addTask: (state, action) => {
      state.list.push({ id: nextId++, description: action.payload, isDone: false });
    },
    toggleTask: (state, action) => {
      const task = state.list.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const { id, newDesc } = action.payload;
      const task = state.list.find((t) => t.id === id);
      if (task) task.description = newDesc;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
```

---

### 🔹 `redux/store.js`

```js
import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";

const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});

export default store;
```

---

### 🔹 `index.js`

```js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import store from "./redux/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```

---

## 🖼️ Aperçu de l'application

Voici un aperçu de la ToDo App :

![Aperçu de la ToDo App](image.png)


---

## 💡 Fonctionnalités à tester

1. Ajouter une tâche dans `AddTask`
2. Voir toutes les tâches dans `ListTask`
3. Cliquer sur une tâche pour la marquer comme terminée
4. Modifier la description d’une tâche
5. Filtrer les tâches selon leur statut

---

## 🧰 Outils utilisés

* **React 18**
* **Redux Toolkit**
* **React-Redux**
* **JavaScript (ES6+)**
* **CSS simple**

---

## ✨ Auteur

Projet réalisé par **Fatma Chenkaoui**
Formation : *Redux Toolkit – ToDo App*
