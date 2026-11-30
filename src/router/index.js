import {createRouter, createWebHistory} from 'vue-router'
import ProjectsView from "@/views/ProjectsView.vue";
import {projects} from "@/helpers/utils.js";
import NotFoundView from "@/views/NotFoundView.vue";

let routes = [
    {
        path: '/',
        name: 'projects',
        component: ProjectsView,
    },
    {
        path: '/projects',
        redirect: '/',
    },
];
projects.forEach(project => {
    routes.push({
        path: '/projects/' + project.slug,
        name: project.title,
        component: project.component,
        props: true,
    })
})

routes.push({
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
})

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

export default router
