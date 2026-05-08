import { Component, signal, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Layer {
  id: string;
  name: string;
  active: boolean;
  color?: string;
}

interface LayerGroup {
  id: string;
  name: string;
  count: number;
  layers?: Layer[];
  subGroups?: LayerGroup[];
  expanded: boolean;
}

interface Analysis {
  id: string;
  name: string;
  location: string;
  status: 'Aprovada' | 'Pendente' | 'Reprovada';
}

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { 
  faLayerGroup, 
  faChartSimple, 
  faClipboardList, 
  faChevronDown, 
  faChevronRight,
  faEye, 
  faCircleInfo, 
  faEllipsisVertical, 
  faClockRotateLeft, 
  faFilter, 
  faPlus,
  faStar,
  faFolder,
  faMagnifyingGlass
} from '@fortawesome/free-solid-svg-icons';
import { CreateAnalysisModalComponent } from '../create-analysis-modal/create-analysis-modal.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatSlideToggleModule, MatIconModule, FaIconComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  // Icons
  faLayerGroup = faLayerGroup;
  faChartSimple = faChartSimple;
  faClipboardList = faClipboardList;
  faChevronDown = faChevronDown;
  faChevronRight = faChevronRight;
  faEye = faEye;
  faCircleInfo = faCircleInfo;
  faEllipsisVertical = faEllipsisVertical;
  faClockRotateLeft = faClockRotateLeft;
  faFilter = faFilter;
  faPlus = faPlus;
  faStar = faStar;
  faFolder = faFolder;
  faMagnifyingGlass = faMagnifyingGlass;

  constructor(private dialog: MatDialog) {}

  collapsed = input<boolean>(false);
  toggle = output<void>();

  activeTab = signal<'camadas' | 'analises' | 'cadastros'>('camadas');
  
  layerGroups = signal<LayerGroup[]>([
    {
      id: 'favorites',
      name: 'Favoritos',
      count: 0,
      layers: [],
      expanded: true
    },
    {
      id: 'mt-layers',
      name: 'Camadas Mato Grosso',
      count: 9,
      expanded: true,
      subGroups: [
        {
          id: 'mt-base',
          name: 'Base Mato Grosso',
          count: 4,
          expanded: true,
          layers: [
            { id: 'limite-mun', name: 'Limites Municipais', active: true, color: 'bg-blue-400' },
            { id: 'area-embarg', name: 'Áreas Embargadas SEMA', active: false, color: 'bg-red-500' },
            { id: 'unidades-cons', name: 'Unidades de Conservação', active: false, color: 'bg-green-600' },
            { id: 'terras-ind', name: 'Terras Indígenas', active: false, color: 'bg-orange-500' }
          ]
        },
        {
          id: 'sema-mt',
          name: 'Sema-mt',
          count: 3,
          expanded: false,
          layers: [
            { id: 'simcar-nao', name: 'simcar não a', active: false, color: 'bg-yellow-500' },
            { id: 'simcar-analis', name: 'simcar analis', active: true, color: 'bg-green-500' },
            { id: 'apf', name: 'APF', active: false, color: 'bg-blue-500' }
          ]
        },
        {
          id: 'intermat-mt',
          name: 'Intermat - mt',
          count: 2,
          expanded: false,
          layers: [
            { id: 'mosaico-fun', name: 'Mosaico Fun', active: false, color: 'bg-purple-500' },
            { id: 'titulos-intermat', name: 'Títulos Emitidos', active: false, color: 'bg-indigo-400' }
          ]
        }
      ]
    },
    {
      id: 'br-layers',
      name: 'Camadas Brasil',
      count: 3,
      expanded: false,
      layers: [
        { id: 'biomas', name: 'Biomas Brasileiros', active: false, color: 'bg-emerald-500' },
        { id: 'rodovias', name: 'Rodovias Federais', active: true, color: 'bg-gray-700' },
        { id: 'hidrografia', name: 'Hidrografia Nacional', active: false, color: 'bg-blue-600' }
      ]
    }
  ]);

  lastAnalyses = signal<Analysis[]>([
    { id: '1', name: 'Fazenda Vigente', location: 'Querência, mt - Fazenda Exemplo', status: 'Aprovada' },
    { id: '2', name: 'Fazenda Vigente', location: 'Querência, mt - Fazenda Exemplo', status: 'Aprovada' }
  ]);

  analysesExpanded = signal(true);

  setTab(tab: 'camadas' | 'analises' | 'cadastros') {
    this.activeTab.set(tab);
  }

  toggleAnalyses() {
    this.analysesExpanded.update(v => !v);
  }

  openCreateAnalysisModal() {
    this.dialog.open(CreateAnalysisModalComponent, {
      width: '90vw',
      maxWidth: '1200px',
      panelClass: 'custom-modal-panel',
      backdropClass: 'custom-modal-backdrop'
    });
  }

  toggleGroup(groupId: string) {
    this.layerGroups.update(groups => this.toggleGroupInList(groups, groupId));
  }

  private toggleGroupInList(groups: LayerGroup[], groupId: string): LayerGroup[] {
    return groups.map(g => {
      if (g.id === groupId) {
        return { ...g, expanded: !g.expanded };
      }
      if (g.subGroups) {
        return { ...g, subGroups: this.toggleGroupInList(g.subGroups, groupId) };
      }
      return g;
    });
  }

  toggleLayer(groupId: string, layerId: string) {
    this.layerGroups.update(groups => this.toggleLayerInList(groups, groupId, layerId));
  }

  private toggleLayerInList(groups: LayerGroup[], groupId: string, layerId: string): LayerGroup[] {
    return groups.map(g => {
      if (g.id === groupId && g.layers) {
        return {
          ...g,
          layers: g.layers.map(l => l.id === layerId ? { ...l, active: !l.active } : l)
        };
      }
      if (g.subGroups) {
        return { ...g, subGroups: this.toggleLayerInList(g.subGroups, groupId, layerId) };
      }
      return g;
    });
  }
}
