<template>
    <div class="footer">

        <NuxtLink target="_blank" to="https://bsky.app/profile/houssmsallem.bsky.social">
            <NuxtImg class="socials" src="/images/bluesky.svg" />
        </NuxtLink>
        <NuxtLink target="_blank" to="https://github.com/housseinmsallem">
            <NuxtImg class="socials" src="/images/github.svg" />
        </NuxtLink>
        <NuxtLink target="_blank" to="https://www.linkedin.com/in/hmsallem/">
            <NuxtImg class="socials" src="/images/linkedin.svg" />
        </NuxtLink>
        <NuxtLink target="_blank" to="mailto:housseinmsallem.dev@gmail.com">
            <NuxtImg class="socials" src="/images/email.svg" />
        </NuxtLink>
    </div>
</template>
<style scoped>
.socials {
    position: relative;
    width: 30px;
}

.footer {
    padding: 1em;
    width: 200px;
    border-radius: 26px;
    border: solid #282626;
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>