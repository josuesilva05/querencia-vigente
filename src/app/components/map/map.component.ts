import { Component, AfterViewInit, signal, ElementRef, viewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { 
  faChevronDown, 
  faXmark, 
  faPrint, 
  faPen, 
  faPlus, 
  faMinus, 
  faLocationCrosshairs, 
  faCompass 
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule, FaIconComponent],
  template: `
    <div class="w-full h-full relative overflow-hidden font-sans">
      <!-- Leaflet Container -->
      <div #mapContainer class="w-full h-full z-0"></div>
      
      <!-- Bottom-Left Map Controls (Satélites & Imóveis) -->
      <div class="absolute bottom-4 left-4 flex items-center gap-3 z-20">
        <!-- Satélites Toggle -->
        <button class="bg-white/90 backdrop-blur h-10 p-1 pr-3 rounded-2xl shadow-xl border border-white/50 flex items-center gap-2 hover:bg-gray-50 transition-all active:scale-95 group">
          <div class="w-8 h-8 rounded-xl overflow-hidden shrink-0 border border-gray-100">
            <img src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/13/4234/2610" alt="Satellite View" class="w-full h-full object-cover">
          </div>
          <span class="text-[12px] font-bold text-gray-700">Satélites</span>
        </button>

        <!-- Imóveis Toggle -->
        <div class="bg-white/90 backdrop-blur h-10 px-4 py-2 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3">
          <span class="text-[12px] font-bold text-gray-700 whitespace-nowrap">Imóveis Cadastrados</span>
          
          <div class="flex items-center gap-2">
            <!-- Custom Toggle -->
            <button 
              (click)="toggleImoveis()"
              [class]="imoveisExpanded() 
                ? 'bg-[linear-gradient(135deg,#98FFAB_0%,#146A3C_100%)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),0_1px_4px_rgba(20,106,60,0.2)]' 
                : 'bg-slate-300'"
              class="w-9 h-[18px] rounded-[9px] border-none relative cursor-pointer flex items-center px-[1.5px] transition-all duration-300">
              <div 
                [class.translate-x-[18px]]="imoveisExpanded()"
                class="w-[15px] h-[15px] bg-white rounded-full transition-transform duration-300 shadow-[0_1px_3px_rgba(0,0,0,0.2)] transform translate-x-0"></div>
            </button>

            <!-- Dropdown Arrow -->
            <button class="text-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center">
              <fa-icon [icon]="faChevronDown" class="text-xs"></fa-icon>
            </button>
          </div>
        </div>
      </div>

      <!-- Details Popup -->
      @if (showDetails()) {
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 bg-white rounded-2xl shadow-2xl z-30 p-6 animate-zoom-in">
          <button (click)="showDetails.set(false)" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center">
            <fa-icon [icon]="faXmark" class="text-sm"></fa-icon>
          </button>
          
          <div class="flex flex-col gap-4">
            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Simcar Não Analisado</span>
            
            <div>
              <label class="text-[11px] font-bold text-gray-800 uppercase tracking-tight block">Nome</label>
              <p class="text-sm text-gray-600 font-medium">{{ selectedFeature()?.name || 'Fazenda Santa Rita de Cassia' }}</p>
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-800 uppercase tracking-tight block">Proprietário</label>
              <p class="text-sm text-gray-600 font-medium">9839485739845 - Osmar Martignago</p>
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-800 uppercase tracking-tight block">Código SICAR</label>
              <p class="text-sm text-gray-600 font-medium break-all">20934802-3984092384092349023809234</p>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <label class="text-[11px] font-bold text-gray-800 uppercase tracking-tight block">Matrícula do imóvel</label>
              </div>
              <button class="text-[10px] font-bold text-blue-600 border border-blue-100 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors">Consultar</button>
            </div>

            <div>
              <label class="text-[11px] font-bold text-gray-800 uppercase tracking-tight block">Situação</label>
            </div>
          </div>
        </div>
      }

      <!-- Bottom Map Controls -->
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white/90 backdrop-blur p-1.5 rounded-2xl shadow-xl border border-white/50 z-20">
        <button (click)="printMap()" class="w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 flex items-center justify-center">
          <fa-icon [icon]="faPrint" class="text-sm"></fa-icon>
        </button>
        <button class="w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 flex items-center justify-center">
          <fa-icon [icon]="faPen" class="text-sm"></fa-icon>
        </button>
        <div class="w-px h-6 bg-gray-200 mx-1"></div>
        <button (click)="zoomIn()" class="w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 flex items-center justify-center">
          <fa-icon [icon]="faPlus" class="text-sm"></fa-icon>
        </button>
        <button (click)="zoomOut()" class="w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 flex items-center justify-center">
          <fa-icon [icon]="faMinus" class="text-sm"></fa-icon>
        </button>
        <button (click)="locateUser()" class="w-10 h-10 bg-green-600 text-white rounded-xl shadow-lg shadow-green-200 hover:bg-green-700 transition-all active:scale-95 mx-1 flex items-center justify-center">
          <fa-icon [icon]="faLocationCrosshairs" class="text-sm"></fa-icon>
        </button>
        <button (click)="resetView()" class="w-10 h-10 hover:bg-gray-100 rounded-xl transition-colors text-gray-600 flex items-center justify-center">
          <fa-icon [icon]="faCompass" class="text-sm"></fa-icon>
        </button>
      </div>

      <!-- Footer Info -->
      <div class="absolute bottom-1 right-4 text-[10px] text-white font-medium drop-shadow-lg z-20 bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
        Lat: {{ coords().lat }} | Long: {{ coords().lng }}
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
  `]
})
export class MapComponent implements AfterViewInit, OnDestroy {
  // Icons
  faChevronDown = faChevronDown;
  faXmark = faXmark;
  faPrint = faPrint;
  faPen = faPen;
  faPlus = faPlus;
  faMinus = faMinus;
  faLocationCrosshairs = faLocationCrosshairs;
  faCompass = faCompass;

  private map?: L.Map;
  private mapElement = viewChild<ElementRef>('mapContainer');
  private resizeObserver?: ResizeObserver;
  
  showDetails = signal(false);
  selectedFeature = signal<any>(null);
  coords = signal({ lat: '-12.6108', lng: '-52.2356' });
  imoveisExpanded = signal(true);

  toggleImoveis() {
    this.imoveisExpanded.set(!this.imoveisExpanded());
  }

  ngAfterViewInit() {
    this.initMap();
  }

  ngOnDestroy() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this.map) {
      this.map.remove();
    }
  }

  private initMap() {
    const el = this.mapElement()?.nativeElement;
    if (!el) return;

    this.map = L.map(el, {
      center: [-12.6108, -52.2356],
      zoom: 13,
      zoomControl: false
    });

    // Satellite Layer
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    }).addTo(this.map);

    // Update coordinates on mouse move
    this.map.on('mousemove', (e: L.LeafletMouseEvent) => {
      this.coords.set({
        lat: e.latlng.lat.toFixed(4),
        lng: e.latlng.lng.toFixed(4)
      });
    });

    // Watch for container resize (e.g. sidebar collapse)
    this.resizeObserver = new ResizeObserver(() => {
      this.map?.invalidateSize();
    });
    this.resizeObserver.observe(el);

    // Add some mock polygons
    this.addMockPolygons();
  }

  private addMockPolygons() {
    if (!this.map) return;

    const polygons = [
      {
        name: 'Fazenda Santa Rita de Cassia',
        coords: [
          [-12.6108, -52.2356],
          [-12.6208, -52.2356],
          [-12.6208, -52.2456],
          [-12.6108, -52.2456]
        ] as L.LatLngExpression[],
        color: '#22c55e'
      },
      {
        name: 'Área de Preservação',
        coords: [
          [-12.6008, -52.2256],
          [-12.6058, -52.2206],
          [-12.6108, -52.2256],
          [-12.6058, -52.2306]
        ] as L.LatLngExpression[],
        color: '#3b82f6'
      }
    ];

    polygons.forEach(p => {
      const poly = L.polygon(p.coords, {
        color: p.color,
        fillColor: p.color,
        fillOpacity: 0.2,
        weight: 2
      }).addTo(this.map!);

      poly.on('click', () => {
        this.selectedFeature.set(p);
        this.showDetails.set(true);
      });

      poly.on('mouseover', () => {
        poly.setStyle({ fillOpacity: 0.4 });
      });

      poly.on('mouseout', () => {
        poly.setStyle({ fillOpacity: 0.2 });
      });
    });
  }

  zoomIn() {
    this.map?.zoomIn();
  }

  zoomOut() {
    this.map?.zoomOut();
  }

  locateUser() {
    this.map?.locate({ setView: true, maxZoom: 16 });
  }

  resetView() {
    this.map?.setView([-12.6108, -52.2356], 13);
  }

  printMap() {
    window.print();
  }
}
