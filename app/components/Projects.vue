<script setup>
const projects = ref([
    {
        id: 1,
        name: "Dabba Dabba",
        description:
            "Created a dashboard for client, employee and financial management.",
        tech: [
            { name: "logos:nextjs-icon" },
            { name: "devicon:nestjs" },
            { name: "logos:docker-icon" },
        ],
    },
    {
        id: 2,
        name: "CCME",
        description:
            "Created, Modified and Mainained a deployed website for CCME.",
        tech: [
            { name: "devicon:html5" },
            { name: "devicon:css3" },
            { name: "devicon:javascript" },
        ],
    },
    {
        id: 3,
        name: "Blog Webapp",
        description:
            "Created a blog application, normal CRUD operations, with comments, likes and posts.",
        tech: [{ name: "logos:nuxt-icon" }],
    },
    {
        id: 4,
        name: "Regear App",
        description:
            "Created a financial management application for the game Albion Online.",
        tech: [{ name: "logos:nuxt-icon" }],
    },
]);
</script>
<template>
    <div class="projects">
        <div v-for="project in projects" :key="project.id" class="project">
            <div>
                <h3>{{ project.name }}</h3>
            </div>
            <NuxtImg src="" />
            <p>{{ project.description }}</p>
            <div class="tech">
                <Icon v-for="(icon, index) in project.tech" :name="icon.name" :key="index" />
            </div>
        </div>
    </div>
</template>
<style scoped>
.project {
    width: 400px;
    padding: 1em;
    border-radius: 26px;
    border: solid #282626;
    display: flex;
    text-align: left;
    flex-direction: column;
    align-items: center;
}

.projects {
    color: #efefef;
    width: 1000px;
    display: flex;
    gap: 1em;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;

}
</style>
