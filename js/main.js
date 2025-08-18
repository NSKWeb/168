function loadNavbar() {
    const navbar = `
        <nav class="bg-white shadow-md">
            <div class="container mx-auto px-8">
                <div class="flex justify-between items-center py-4">
                    <a href="index.html" class="text-2xl font-bold text-blue-600">FertilizerCalc</a>
                    <div class="hidden md:flex space-x-4">
                        <a href="index.html" class="text-gray-600 hover:text-blue-600">Home</a>
                        <a href="calculator.html" class="text-gray-600 hover:text-blue-600">Calculator</a>
                        <a href="blog.html" class="text-gray-600 hover:text-blue-600">Blog</a>
                        <a href="about.html" class="text-gray-600 hover:text-blue-600">About</a>
                        <a href="contact.html" class="text-gray-600 hover:text-blue-600">Contact</a>
                    </div>
                    <div class="md:hidden">
                        <button id="mobile-menu-button" class="text-gray-600 hover:text-blue-600 focus:outline-none">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div id="mobile-menu" class="hidden md:hidden">
                <a href="index.html" class="block py-2 px-4 text-sm text-gray-600 hover:bg-blue-100">Home</a>
                <a href="calculator.html" class="block py-2 px-4 text-sm text-gray-600 hover:bg-blue-100">Calculator</a>
                <a href="blog.html" class="block py-2 px-4 text-sm text-gray-600 hover:bg-blue-100">Blog</a>
                <a href="about.html" class="block py-2 px-4 text-sm text-gray-600 hover:bg-blue-100">About</a>
                <a href="contact.html" class="block py-2 px-4 text-sm text-gray-600 hover:bg-blue-100">Contact</a>
            </div>
        </nav>
    `;
    document.getElementById('navbar-container').innerHTML = navbar;

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

function loadFooter() {
    const footer = `
        <footer class="bg-gray-800 text-white py-8">
            <div class="container mx-auto text-center">
                <p>&copy; 2024 Fertilizer Calculator. All rights reserved.</p>
                <div class="mt-4">
                    <a href="privacy.html" class="text-gray-400 hover:text-white mx-2">Privacy Policy</a>
                    <a href="terms.html" class="text-gray-400 hover:text-white mx-2">Terms of Service</a>
                </div>
            </div>
        </footer>
    `;
    document.getElementById('footer-container').innerHTML = footer;
}

document.addEventListener('DOMContentLoaded', () => {
    loadNavbar();
    loadFooter();
});
