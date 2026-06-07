<script setup lang="ts">
</script>
<template>
    <div class="projects">
        <div v-for="project in projects" :key="project.id" class="project">
            
            <div v-if="project.link" class="project-link-container">
                <NuxtLink class="project-link" :to="project.link" target="_blank" external>
                    View Project
                </NuxtLink>
            </div>
            <div class="project-image">
                <NuxtIframe :src="project.img" />
            </div>
            <div>
                <h3>{{ project.name }}</h3>
            </div>
            <p>{{ project.description }}</p>
            <div class="tech">
                <Icon v-for="(icon, index) in project.tech" :name="icon.name" :key="index" />
            </div>
        </div>
    </div>
</template>
<style scoped>
.project {
    position: relative;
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

/* .project-image {
    width: 100%;
    height: 200px;
    border-radius: 26px;
    overflow: hidden;
} */
.project-link-container {
    position: absolute;
    right: 1em;
    top: 0.5em;
}

.project-link {
    color: #efefef;
    text-decoration: underline;
}
</style>
