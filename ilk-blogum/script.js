// Basit başlangıç - gezegenleri sonra ekleriz
class SpaceBackground {
    constructor() {
        this.canvas = document.getElementById('planet-orbit');
        if (!this.canvas) {
            console.log('Canvas bulunamadı, efektler CSS ile yükleniyor...');
            return;
        }
        
        console.log('🚀 Uzay arkaplanı hazır!');
        console.log('✅ Mevcut görseller kullanılıyor:');
        console.log('   - navbar-space-bg.png');
        console.log('   - planet-glow.png'); 
        console.log('   - shotting-stars.png');
        
        // Gezegenleri daha sonra buraya ekleyeceğiz
        this.initSimplePlanets();
    }
    
    initSimplePlanets() {
        // Basit gezegen efektleri için hazırlık
        console.log('🌌 Basit gezegen efekti hazır');
        
        // Buraya daha sonra küçük gezegenler ekleyeceğiz
    }
}


// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏠 DOM hazır, SpaceBackground başlatılıyor...');
    const spaceBg = new SpaceBackground();
});

