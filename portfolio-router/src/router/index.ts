import { createRouter, createWebHistory } from "vue-router"

import Home from "@/views/Home.vue"
import About from "@/views/About.vue"
import Project from "@/views/Project.vue"
import ProjectDetail from "@/views/ProjectDetail.vue"
import NotFound from "@/views/NotFound.vue"

const routes = [
  {
    path: "/",
    name: "home",
    component: Home
  },
  {
    path: "/about",
    name: "about",
    component: About
  },
  {
    path: "/project",
    name: "project",
    component: Project
  },

  // ✅ Dynamic route (FIXED)
  {
    path: "/projects/:id",
    name: "project-detail",
    component: ProjectDetail
  },

  // ✅ 404 route (FIXED)
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router