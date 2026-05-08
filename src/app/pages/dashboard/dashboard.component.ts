import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChartPie, faChartLine, faLocationDot, faXmark, faBell, faChevronDown, faFileLines, faPhone, faCalendarDays, faSearch, faChevronRight, faFilter } from '@fortawesome/free-solid-svg-icons';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';
import { MapComponent } from '../../components/map/map.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent, MapComponent, FaIconComponent],
  template: `
    <div class="relative h-screen w-screen overflow-hidden bg-gray-100">
      
      <!-- Main Content (Map) - always 100% -->
      <main 
        class="absolute inset-0 transition-all duration-300 ease-in-out"
        [class]="sidebarCollapsed() ? 'left-0' : 'left-96'">
        <app-map></app-map>
      </main>

      <!-- Header / Search -->
      <app-header 
        class="absolute top-4 z-20 transition-all duration-300 ease-in-out"
        [class]="sidebarCollapsed() ? 'left-[72px]' : 'left-[calc(24rem+40px)]'">
      </app-header>

      <!-- Toggle Button (Floating) -->
      <button 
        (click)="toggleSidebar()"
        class="fixed top-4 z-50 w-10 h-10 bg-white border border-gray-100 rounded-full shadow-2xl flex items-center justify-center text-gray-500 hover:text-green-600 hover:scale-110 active:scale-95 transition-all duration-300 ease-in-out"
        [class]="sidebarCollapsed() ? 'left-[12px]' : 'left-[calc(24rem-20px)]'">
        <fa-icon 
          [icon]="faChevronLeft"
          [class.rotate-180]="sidebarCollapsed()"
          class="transition-transform duration-300"></fa-icon>
      </button>

      <!-- Sidebar Container -->
      <div 
        class="absolute top-0 left-0 h-full z-40 transition-transform duration-300 ease-in-out"
        [class.-translate-x-full]="sidebarCollapsed()">
        <app-sidebar 
          [collapsed]="sidebarCollapsed()" 
          (toggle)="toggleSidebar()"
          class="block h-full w-96">
        </app-sidebar>
      </div>

      <!-- Right Dashboard Toggle -->
      <button 
        (click)="toggleRightPanel()"
        class="absolute right-0 top-4 bottom-4 w-10 bg-white/90 backdrop-blur-md border-l border-y border-gray-200 rounded-l-2xl shadow-[-4px_0_24px_-4px_rgba(0,0,0,0.1)] z-30 flex flex-col items-center justify-center gap-4 group transition-all hover:w-12 active:scale-95"
        [class.hidden]="rightPanelOpened()">
        <div class="flex items-center gap-2 rotate-90 whitespace-nowrap">
          <fa-icon [icon]="faChartPie" class="text-green-600 -rotate-90"></fa-icon>
          <span class="text-sm font-bold text-gray-700 uppercase tracking-widest">Dashboard de Querência</span>
        </div>
      </button>
      <!-- Right Dashboard Panel (Full Screen) -->
      <div 
        class="absolute top-0 right-0 h-full bg-[#F3FBF6] z-40 transition-all duration-500 ease-in-out overflow-hidden flex flex-col"
        [style.left]="!rightPanelOpened() ? '100%' : (sidebarCollapsed() ? '0' : '24rem')">
        
        <!-- Top Header -->
        <header class="h-20 flex items-center justify-between px-10 shrink-0">
          <div>
            <h1 class="text-2xl font-black text-[#18673C] tracking-tight">Dashaboard</h1>
            <p class="text-[13px] text-gray-400 font-medium mt-0.5">Dashaboard atualizado na data de 16/04/2026</p>
          </div>
          
          <div class="flex items-center gap-4">
            <!-- Notification -->
            <button class="w-11 h-11 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-400 hover:text-[#18673C] transition-all relative">
              <fa-icon [icon]="faBell"></fa-icon>
              <span class="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <!-- User Profile -->
            <div class="bg-white px-3 py-1.5 rounded-full shadow-sm flex items-center gap-3 border border-gray-100/50">
              <div class="w-8 h-8 rounded-full overflow-hidden bg-gray-100">
                <img src="https://i.pravatar.cc/100?u=joao" alt="João" class="w-full h-full object-cover">
              </div>
              <span class="text-sm font-bold text-gray-700">João Fulano</span>
              <fa-icon [icon]="faChevronDown" class="text-[10px] text-gray-400 mr-2"></fa-icon>
            </div>

            <!-- Close Button -->
            <button (click)="toggleRightPanel()" class="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-red-500 transition-all ml-2">
              <fa-icon [icon]="faXmark" class="text-xl"></fa-icon>
            </button>
          </div>
        </header>

        <!-- Main Dashboard Area -->
        <div class="flex-1 overflow-y-auto px-10 pb-10 space-y-8 custom-scrollbar">
          
          <!-- Visão Geral Section -->
          <section class="space-y-6">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <fa-icon [icon]="faChartLine" class="text-[#18673C] text-lg"></fa-icon>
                <h2 class="text-xl font-bold text-[#18673C]">Visão geral</h2>
              </div>
              <div class="bg-white px-5 py-2.5 rounded-2xl border border-gray-100 text-[13px] font-bold text-gray-500 shadow-sm flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-all">
                Últimos 7 dias
                <fa-icon [icon]="faChevronDown" class="text-[10px] text-gray-400"></fa-icon>
              </div>
            </div>

            <!-- Top Grid (Stats + Map) -->
            <div class="grid grid-cols-12 gap-8">
              <!-- Left Side: 2x2 Stats -->
              <div class="col-span-5 grid grid-cols-2 gap-6">
                <!-- Card 1 -->
                <div class="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                  <div class="flex justify-between items-center mb-3">
                    <span class="text-[13px] font-bold text-gray-400">Simcar Atualizados</span>
                    <span class="text-[11px] font-black text-green-500 flex items-center gap-1">
                      <fa-icon [icon]="faChartLine" class="text-[8px]"></fa-icon> 7%
                    </span>
                  </div>
                  <p class="text-3xl font-black text-[#18673C] mb-4">24</p>
                  <div class="h-24 -mx-2">
                    <svg class="w-full h-full text-[#34A853]" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M0,30 Q10,25 20,28 T40,20 T60,25 T80,15 T100,10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                      <!-- Data points -->
                      <circle cx="0" cy="30" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                      <circle cx="20" cy="28" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                      <circle cx="40" cy="20" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                      <circle cx="60" cy="25" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                      <circle cx="80" cy="15" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                      <circle cx="100" cy="10" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                    <!-- Hover dates list at bottom -->
                    <div class="flex justify-between px-1 mt-1 text-[9px] font-bold text-gray-300">
                      <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
                    </div>
                  </div>
                </div>

                <!-- Card 2 -->
                <div class="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                  <div class="flex justify-between items-center mb-3">
                    <span class="text-[13px] font-bold text-gray-400">Sigef Atualizados</span>
                    <span class="text-[11px] font-black text-green-500 flex items-center gap-1">
                      <fa-icon [icon]="faChartLine" class="text-[8px]"></fa-icon> 5%
                    </span>
                  </div>
                  <p class="text-3xl font-black text-[#18673C] mb-4">32</p>
                  <div class="h-24 -mx-2">
                    <svg class="w-full h-full text-[#34A853]" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M0,35 Q20,30 40,32 T70,15 T100,10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                      <circle cx="0" cy="35" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/><circle cx="40" cy="32" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/><circle cx="100" cy="10" r="2" fill="white" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                    <div class="flex justify-between px-1 mt-1 text-[9px] font-bold text-gray-300">
                      <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
                    </div>
                  </div>
                </div>

                <!-- Card 3 -->
                <div class="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                  <div class="flex justify-between items-center mb-3">
                    <span class="text-[13px] font-bold text-gray-400">Embargos resolvidos</span>
                    <span class="text-[11px] font-black text-green-500 flex items-center gap-1">
                      <fa-icon [icon]="faChartLine" class="text-[8px]"></fa-icon> 12%
                    </span>
                  </div>
                  <p class="text-3xl font-black text-[#18673C] mb-4">27</p>
                  <div class="h-24 -mx-2">
                    <svg class="w-full h-full text-[#34A853]" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M0,38 Q20,35 40,30 T70,25 T100,5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                    <div class="flex justify-between px-1 mt-1 text-[9px] font-bold text-gray-300">
                      <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
                    </div>
                  </div>
                </div>

                <!-- Card 4 -->
                <div class="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                  <div class="flex justify-between items-center mb-3">
                    <span class="text-[13px] font-bold text-gray-400">Cadastros</span>
                    <span class="text-[11px] font-black text-red-500 flex items-center gap-1">
                      <fa-icon [icon]="faChartLine" class="text-[8px] rotate-180"></fa-icon> 3%
                    </span>
                  </div>
                  <p class="text-3xl font-black text-[#18673C] mb-4">1200</p>
                  <div class="h-24 -mx-2">
                    <svg class="w-full h-full text-[#EA4335]" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M0,20 Q20,25 40,22 T70,30 T100,28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                    <div class="flex justify-between px-1 mt-1 text-[9px] font-bold text-gray-300">
                      <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Side: Big Map -->
              <div class="col-span-7 bg-white p-4 rounded-[40px] shadow-sm border border-gray-100/50 flex flex-col relative group">
                <div class="absolute top-8 left-8 z-10 flex gap-4">
                  <button class="bg-white px-5 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-2 text-sm font-bold text-[#18673C] hover:bg-gray-50 transition-all active:scale-95">
                    <fa-icon [icon]="faLocationDot"></fa-icon>
                    Map
                  </button>
                  <div class="bg-white px-4 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3 w-80">
                    <fa-icon [icon]="faSearch" class="text-gray-300"></fa-icon>
                    <input type="text" placeholder="Buscar um imóvel" class="bg-transparent border-none outline-none text-sm w-full font-medium placeholder:text-gray-300">
                  </div>
                </div>

                <div class="absolute right-8 bottom-12 z-10 flex flex-col gap-2">
                  <button class="w-10 h-10 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#18673C]">+</button>
                  <button class="w-10 h-10 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#18673C]">-</button>
                </div>

                <div class="flex-1 rounded-[32px] overflow-hidden bg-gray-100">
                   <app-map></app-map>
                </div>
              </div>
            </div>
          </section>

          <!-- Bottom Section -->
          <div class="grid grid-cols-12 gap-8 items-start">
            <!-- Updates List -->
            <div class="col-span-4 space-y-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <fa-icon [icon]="faFileLines" class="text-[#18673C] text-lg"></fa-icon>
                  <h2 class="text-lg font-bold text-[#18673C]">Atualizações no município</h2>
                </div>
                <button class="bg-white px-4 py-2 rounded-2xl border border-gray-100 text-[11px] font-bold text-gray-500 shadow-sm flex items-center gap-2 hover:bg-gray-50 transition-all">
                  Ver Todas
                  <fa-icon [icon]="faChevronRight" class="text-[8px]"></fa-icon>
                </button>
              </div>

              <div class="bg-white rounded-[32px] shadow-sm border border-gray-100/50 p-3">
                <div class="flex bg-[#F3FBF6] p-1.5 rounded-2xl mb-4">
                  <button class="flex-1 py-2.5 bg-white rounded-xl shadow-sm text-[11px] font-black uppercase tracking-wider text-[#18673C]">Novas <span class="ml-1 px-1.5 py-0.5 bg-[#18673C] text-white rounded-full text-[9px]">5</span></button>
                  <button class="flex-1 py-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">Ultimos 5 dias <span class="ml-1 px-1.5 py-0.5 bg-gray-200 text-gray-500 rounded-full text-[9px]">7</span></button>
                </div>

                <!-- Update Card Item -->
                <div class="p-5 space-y-4 hover:bg-gray-50 transition-all rounded-3xl group cursor-pointer">
                  <div class="flex justify-between items-start">
                    <div class="space-y-1">
                      <p class="text-[11px] font-bold text-gray-400">Matricula • <span class="text-gray-600">3672829</span></p>
                      <div class="flex gap-2 pt-1">
                        <span class="px-3 py-1 bg-gray-100 text-[10px] font-black text-gray-500 rounded-lg uppercase tracking-tight">Embargo</span>
                        <span class="px-3 py-1 bg-[#F0F9F4] text-[10px] font-black text-[#18673C] border border-[#18673C]/10 rounded-lg uppercase tracking-tight flex items-center gap-1.5">
                          <span class="w-1.5 h-1.5 rounded-full bg-[#18673C]"></span>
                          Retirado
                        </span>
                      </div>
                    </div>
                    <div class="w-10 h-10 rounded-full border-2 border-white shadow-md overflow-hidden bg-gray-100">
                      <img src="https://i.pravatar.cc/100?u=user" alt="Owner">
                    </div>
                  </div>
                  
                  <div class="space-y-1">
                    <p class="text-sm font-extrabold text-gray-800">João Fulano</p>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2 text-[11px] font-bold text-gray-400">
                        <fa-icon [icon]="faPhone"></fa-icon>
                        (12)3456-7890
                      </div>
                      <p class="text-[11px] font-black text-gray-400 uppercase">24 Jun 2025</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Gantt / Timeline -->
            <div class="col-span-8 space-y-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <fa-icon [icon]="faCalendar" class="text-[#18673C] text-lg"></fa-icon>
                  <h2 class="text-lg font-bold text-[#18673C]">Data de movimentações</h2>
                </div>
                <div class="bg-[#F0F9F4]/50 p-1 rounded-2xl flex gap-1 border border-[#18673C]/5">
                  <button class="px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">Hoje</button>
                  <button class="px-8 py-2.5 bg-white rounded-xl shadow-sm text-[11px] font-black uppercase tracking-wider text-[#18673C]">7 dias</button>
                  <button class="px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">Ultimo Mês</button>
                </div>
              </div>

              <!-- Timeline Grid -->
              <div class="bg-white rounded-[40px] shadow-sm border border-gray-100/50 p-8">
                <div class="flex justify-between items-center mb-8">
                  <div class="flex items-center gap-4">
                    <div class="bg-white px-4 py-2 rounded-xl border border-gray-100 text-xs font-bold text-gray-600 flex items-center gap-3 shadow-sm cursor-pointer">
                      Últimos <fa-icon [icon]="faChevronDown" class="text-[10px] text-gray-300"></fa-icon>
                    </div>
                    <button class="w-10 h-10 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#18673C] shadow-sm transition-all">
                       <fa-icon [icon]="faFilter"></fa-icon>
                    </button>
                  </div>
                  <div class="text-sm font-black text-gray-400 tracking-widest">2026</div>
                </div>

                <!-- Simple Table / Grid for Timeline -->
                <div class="space-y-4 border-t border-gray-50 pt-8">
                  <!-- Header Row -->
                  <div class="grid grid-cols-5 gap-4 px-2 mb-6">
                    @for (date of ['1 Jun - 7 Jun', '8 Jun - 15 Jun', '16 Jun - 22 Jun', '23 Jun - 29 Jun', '30 Jun - 6 Jul']; track date) {
                      <div class="text-[10px] font-black text-gray-300 uppercase tracking-tight text-center">{{date}}</div>
                    }
                  </div>
                  
                  <!-- Data Rows -->
                  @for (row of [1, 2]; track row) {
                    <div class="group py-3 flex items-center gap-6">
                       <div class="w-32 shrink-0">
                          <p class="text-[10px] font-black text-gray-400 uppercase tracking-tighter mb-1">Cadastro SIGEF</p>
                          <span class="px-2 py-1 bg-gray-100 rounded text-[9px] font-black text-gray-500 border border-gray-200">cod. sigef</span>
                       </div>
                       <div class="flex-1 h-12 bg-gray-50/30 rounded-2xl relative overflow-hidden flex items-center">
                          <!-- The visual bar/pill -->
                          <div 
                            [style.left]="row === 1 ? '15%' : '45%'"
                            [style.width]="row === 1 ? '35%' : '40%'"
                            class="absolute h-10 bg-[#F0F9F4] border border-[#18673C]/10 rounded-2xl flex items-center px-4 gap-3 shadow-sm group-hover:shadow-md transition-all">
                            <div class="w-4 h-4 rounded-full bg-[#18673C]/80 shadow-inner"></div>
                            <span class="text-[11px] font-black text-[#18673C]">Fazenda Boa Vista</span>
                          </div>
                          
                          @if (row === 1) {
                            <div 
                              class="absolute left-[70%] h-10 px-4 bg-white border border-[#18673C]/20 rounded-2xl flex items-center gap-3 shadow-md">
                               <fa-icon [icon]="faCalendar" class="text-[#18673C] text-[10px]"></fa-icon>
                               <span class="text-[11px] font-black text-[#18673C]">24 Jun 2024</span>
                            </div>
                          }
                       </div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  faChevronLeft = faChevronLeft;
  faChartPie = faChartPie;
  faChartLine = faChartLine;
  faLocationDot = faLocationDot;
  faXmark = faXmark;
  faBell = faBell;
  faChevronDown = faChevronDown;
  faFileLines = faFileLines;
  faPhone = faPhone;
  faCalendar = faCalendarDays;
  faSearch = faSearch;
  faChevronRight = faChevronRight;
  faFilter = faFilter;

  sidebarCollapsed = signal(false);
  rightPanelOpened = signal(false);

  toggleSidebar() {
    this.sidebarCollapsed.update(v => !v);
  }

  toggleRightPanel() {
    this.rightPanelOpened.update(v => !v);
  }
}
