export default defineNuxtRouteMiddleware((to, from) => {
    const user = useCookie('auth_user');
    const   isLoggedIn = !!user.value

    if(to.path.startsWith('/dashboard') && !isLoggedIn){
        return navigateTo('login')
    }

    if(to.path === '/login' && isLoggedIn){
        return navigateTo('dashboard');
    }




})

