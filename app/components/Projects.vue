<script setup></script>
<template>
    <div class="projects">
        <div class="project">
            <h3>Dabba Dabba</h3>
            <p>Created a dashboard for client, employee and financial management.</p>
            <div class="tech">
                <Icon name="logos:nextjs-icon" />
                <Icon name="devicon:nestjs" />
                <Icon name="logos:docker-icon" />
            </div>
        </div>
        <div class="project">CCME
            <h3>CCME</h3>
            <p>Created, Modified and Mainained a deployed website for CCME.</p>
            <div class="tech">
                <Icon name="devicon:html5" />
                <Icon name="devicon:css3" />
                <Icon name="devicon:javascript" />
            </div>
        </div>
        <div class="project">Blog
            <h3>Blog Webapp</h3>
            <p>Created a blog application, normal CRUD operations, with comments, likes and posts .</p>
            <div class="tech">*
                <Icon name="logos:nuxt-icon" />
            </div>
        </div>
        <div class="project">Regear
            <h3>Regear App</h3>
            <p>Created a financial management application for the game Albion Online.</p>
            <div class="tech">
                <Icon name="logos:nuxt-icon" />
            </div>
        </div>
    </div>
</template>
<style scoped>
.project {}

.projects {
    color: #efefef;
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-rows: 2fr 1fr;
}
</style>