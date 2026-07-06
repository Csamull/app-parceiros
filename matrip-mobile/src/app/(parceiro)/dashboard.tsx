import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  SafeAreaView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Home as HomeIcon,
  FileText,
  Plane,
  ShoppingBag,
  DollarSign,
  Bell,
  User,
  LogOut,
  ArrowUpRight,
  FileCheck,
  Tag,
  BarChart2,
  Edit2,
  Eye,
  Trash2,
  Search,
  PlusCircle,
} from 'lucide-react-native';
import { Colors } from '@/constants/theme';
import { sessionStorage } from '@/utils/storage';

const CHART_DATA = [
  { month: 'Out', vendas: 18 },
  { month: 'Nov', vendas: 30 },
  { month: 'Dez', vendas: 25 },
  { month: 'Jan', vendas: 44 },
  { month: 'Fev', vendas: 38 },
  { month: 'Mar', vendas: 57 },
];

const KPI = [
  { label: 'Solicitações de viagens', value: '64', icon: FileText, color: '#2196F3', bg: '#E3F2FD' },
  { label: 'Viagens em andamento', value: '12', icon: Plane, color: '#4CAF50', bg: '#E8F5E9' },
  { label: 'Produtos/serviços vendidos', value: '89', icon: ShoppingBag, color: '#9C27B0', bg: '#F3E5F5' },
  { label: 'Pagamentos a receber', value: 'R$ 48K', icon: DollarSign, color: '#B06907', bg: '#F9E4BE' },
];

const INITIAL_SALES = [
  { id: 1, product: 'Pacote Carolina 7 dias', status: 'pago', value: 'R$ 8.400' },
  { id: 2, product: 'Pacote São luís 10 dias', status: 'pendente', value: 'R$ 1.200' },
  { id: 3, product: 'Pacote Barreirinhas 5 dias', status: 'pago', value: 'R$ 14.500' },
  { id: 4, product: 'Pacote Raposa 1 dia', status: 'cancelado', value: 'R$ 350' },
  { id: 5, product: 'Viagem Tutóia 3 noites', status: 'pendente', value: 'R$ 2.100' },
];

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Pacote Carolina 7 dias', status: 'ativo', promo: 'R$ 7.999' },
  { id: 2, name: 'Seguro Viagem São luís', status: 'ativo', promo: 'R$ 989' },
  { id: 3, name: 'Passeio de Barco Raposa', status: 'inativo', promo: 'R$ 12.900' },
  { id: 4, name: 'Pacote São luís - Barreirinhas ', status: 'ativo', promo: 'R$ 299' },
];

const SALE_STATUS: Record<string, { bg: string; text: string }> = {
  pago: { bg: '#E8F5E9', text: '#2E7D32' },
  pendente: { bg: '#FFFDE7', text: '#F57F17' },
  cancelado: { bg: '#FFEBEE', text: '#C62828' },
};

const PROD_STATUS: Record<string, { bg: string; text: string }> = {
  ativo: { bg: '#E8F5E9', text: '#2E7D32' },
  inativo: { bg: '#EEEEEE', text: '#616161' },
};

export default function PartnerDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'home' | 'sales' | 'products' | 'profile'>('home');
  const [salesSearch, setSalesSearch] = useState('');
  const [prodSearch, setProdSearch] = useState('');
  const [sales, setSales] = useState(INITIAL_SALES);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  const displayName = sessionStorage.getItem('matrip_display_name') || 'SOLtur';

  const handleLogout = () => {
    sessionStorage.clear();
    router.replace('/login');
  };

  const filteredSales = sales.filter(
    (s) =>
      s.product.toLowerCase().includes(salesSearch.toLowerCase()) ||
      s.status.toLowerCase().includes(salesSearch.toLowerCase())
  );

  const filteredProds = products.filter(
    (p) =>
      p.name.toLowerCase().includes(prodSearch.toLowerCase()) ||
      p.status.toLowerCase().includes(prodSearch.toLowerCase())
  );

  const handleDeleteProduct = (id: number) => {
    Alert.alert('Excluir Produto', 'Deseja realmente excluir este produto?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          setProducts((prev) => prev.filter((p) => p.id !== id));
        },
      },
    ]);
  };

  const handleNewProduct = () => {
    Alert.alert('Novo Produto', 'Esta funcionalidade será integrada ao backend em breve.');
  };

  // Custom visual SVG-like bar chart using pure React Native Views
  const renderChart = () => {
    const maxSales = Math.max(...CHART_DATA.map((d) => d.vendas));
    return (
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.sectionTitle}>Histórico de vendas</Text>
          <View style={styles.badgeSuccess}>
            <ArrowUpRight size={12} color="#2E7D32" />
            <Text style={styles.badgeSuccessText}>+32%</Text>
          </View>
        </View>
        <View style={styles.chartContainer}>
          <View style={styles.chartBars}>
            {CHART_DATA.map((item, i) => {
              const barHeight = (item.vendas / maxSales) * 100;
              return (
                <View key={i} style={styles.chartBarCol}>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: `${barHeight}%` }]} />
                  </View>
                  <Text style={styles.chartMonthLabel}>{item.month}</Text>
                  <Text style={styles.chartValLabel}>{item.vendas}k</Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.userInfo}>
            <Image
              source={require('@/assets/logo_matrip.png')}
              style={styles.avatar}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.headerSub}>Matrip Corporate Parceiros</Text>
              <Text style={styles.headerTitle}>Olá, {displayName}!</Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerIconBtn}>
              <Bell size={18} color="#ffffff" />
              <View style={styles.badgeDot} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/profile')}
              style={styles.headerIconBtn}
            >
              <User size={18} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogout} style={styles.headerIconBtn}>
              <LogOut size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} bounces={true}>
        {activeTab === 'home' && (
          <View style={styles.tabContent}>
            {/* KPI CARDS */}
            <View style={styles.kpiGrid}>
              {KPI.map((kpi, i) => {
                const IconComponent = kpi.icon;
                return (
                  <View key={i} style={styles.kpiCard}>
                    <View style={[styles.kpiIconWrapper, { backgroundColor: kpi.bg }]}>
                      <IconComponent size={19} color={kpi.color} />
                    </View>
                    <Text style={styles.kpiLabel}>{kpi.label}</Text>
                    <Text style={styles.kpiValue}>{kpi.value}</Text>
                  </View>
                );
              })}
            </View>

            {/* QUICK ACTIONS */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Ações rápidas</Text>
              <View style={styles.actionGrid}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => router.push('/contratos')}
                >
                  <View style={[styles.actionIconWrapper, { backgroundColor: '#E3F2FD' }]}>
                    <FileCheck size={18} color="#2196F3" />
                  </View>
                  <Text style={styles.actionText}>Gerenciar Contratos</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => router.push('/promocoes')}
                >
                  <View style={[styles.actionIconWrapper, { backgroundColor: '#E8F5E9' }]}>
                    <Tag size={18} color="#4CAF50" />
                  </View>
                  <Text style={styles.actionText}>Ver promoções atuais</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => router.push('/servicos')}
                >
                  <View style={[styles.actionIconWrapper, { backgroundColor: '#F3E5F5' }]}>
                    <ShoppingBag size={18} color="#9C27B0" />
                  </View>
                  <Text style={styles.actionText}>Atualizar serviços</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => router.push('/relatorios-parceiro')}
                >
                  <View style={[styles.actionIconWrapper, { backgroundColor: '#F9E4BE' }]}>
                    <BarChart2 size={18} color="#B06907" />
                  </View>
                  <Text style={styles.actionText}>Relatório de vendas</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* CHART */}
            {renderChart()}
          </View>
        )}

        {activeTab === 'sales' && (
          <View style={styles.tabContent}>
            {/* SALES TABLE */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Tabela de Vendas</Text>
              <View style={styles.searchWrapper}>
                <Search size={16} color="#758494" style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Pesquisar venda..."
                  placeholderTextColor="#758494"
                  value={salesSearch}
                  onChangeText={setSalesSearch}
                />
              </View>

              <View style={styles.tableCard}>
                {filteredSales.map((s, i) => {
                  const statusInfo = SALE_STATUS[s.status] || { bg: '#EEEEEE', text: '#616161' };
                  return (
                    <View
                      key={s.id}
                      style={[
                        styles.tableRow,
                        i === filteredSales.length - 1 ? styles.tableRowLast : null,
                      ]}
                    >
                      <View style={styles.tableRowIconWrapper}>
                        <ShoppingBag size={17} color="#7B1FA2" />
                      </View>
                      <View style={styles.tableRowMain}>
                        <Text style={styles.tableRowTitle} numberOfLines={1}>
                          {s.product}
                        </Text>
                        <Text style={styles.tableRowSubtitle}>{s.value}</Text>
                      </View>
                      <View
                        style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}
                      >
                        <Text style={[styles.statusBadgeText, { color: statusInfo.text }]}>
                          {s.status.toUpperCase()}
                        </Text>
                      </View>
                      <TouchableOpacity style={styles.rowActionBtn}>
                        <Eye size={13} color="#758494" />
                      </TouchableOpacity>
                    </View>
                  );
                })}
                {filteredSales.length === 0 && (
                  <Text style={styles.emptyText}>Nenhuma venda encontrada.</Text>
                )}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'products' && (
          <View style={styles.tabContent}>
            {/* PRODUCTS TABLE */}
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitle}>Produtos e Serviços</Text>
                <TouchableOpacity
                  onPress={handleNewProduct}
                  activeOpacity={0.8}
                  style={styles.newButton}
                >
                  <PlusCircle size={14} color="#ffffff" style={styles.newButtonIcon} />
                  <Text style={styles.newButtonText}>Novo</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.searchWrapper}>
                <Search size={16} color="#758494" style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Pesquisar produto..."
                  placeholderTextColor="#758494"
                  value={prodSearch}
                  onChangeText={setProdSearch}
                />
              </View>

              <View style={styles.tableCard}>
                {filteredProds.map((p, i) => {
                  const statusInfo = PROD_STATUS[p.status] || { bg: '#EEEEEE', text: '#616161' };
                  return (
                    <View
                      key={p.id}
                      style={[
                        styles.tableRow,
                        i === filteredProds.length - 1 ? styles.tableRowLast : null,
                      ]}
                    >
                      <View style={[styles.tableRowIconWrapper, { backgroundColor: '#FFFDE7' }]}>
                        <Tag size={17} color="#F57F17" />
                      </View>
                      <View style={styles.tableRowMain}>
                        <Text style={styles.tableRowTitle} numberOfLines={1}>
                          {p.name}
                        </Text>
                        <Text style={styles.tableRowSubtitle}>Promo: {p.promo}</Text>
                      </View>
                      <View
                        style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}
                      >
                        <Text style={[styles.statusBadgeText, { color: statusInfo.text }]}>
                          {p.status.toUpperCase()}
                        </Text>
                      </View>
                      <View style={styles.rowActionGroup}>
                        <TouchableOpacity style={styles.rowActionBtn}>
                          <Edit2 size={13} color="#758494" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => handleDeleteProduct(p.id)}
                          style={[styles.rowActionBtn, styles.rowActionBtnDestructive]}
                        >
                          <Trash2 size={13} color="#C62828" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
                {filteredProds.length === 0 && (
                  <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
                )}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'profile' && (
          <View style={styles.tabContent}>
            <View style={styles.profileCard}>
              <View style={styles.profileHeader}>
                <Image
                  source={require('@/assets/logo_matrip.png')}
                  style={styles.profileAvatar}
                  resizeMode="contain"
                />
                <Text style={styles.profileName}>{displayName}</Text>
                <Text style={styles.profileEmail}>contato@soltur.com.br</Text>
              </View>

              <View style={styles.profileDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>CNPJ</Text>
                  <Text style={styles.detailVal}>12.345.678/0001-90</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Telefone</Text>
                  <Text style={styles.detailVal}>(98) 99999-1111</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Nível de Acesso</Text>
                  <Text style={styles.detailVal}>Parceiro Corporativo</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => router.push('/profile')}
                style={styles.editProfileBtn}
              >
                <Text style={styles.editProfileBtnText}>Editar Perfil</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
                <LogOut size={16} color="#ffffff" style={{ marginRight: 8 }} />
                <Text style={styles.logoutBtnText}>Fazer Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('home')}
          activeOpacity={0.7}
        >
          <View style={[styles.navIconBg, activeTab === 'home' ? styles.navIconBgActive : null]}>
            <HomeIcon size={20} color={activeTab === 'home' ? '#CF8309' : '#758494'} />
          </View>
          <Text style={[styles.navText, activeTab === 'home' ? styles.navTextActive : null]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('sales')}
          activeOpacity={0.7}
        >
          <View style={[styles.navIconBg, activeTab === 'sales' ? styles.navIconBgActive : null]}>
            <ShoppingBag size={20} color={activeTab === 'sales' ? '#CF8309' : '#758494'} />
          </View>
          <Text style={[styles.navText, activeTab === 'sales' ? styles.navTextActive : null]}>
            Vendas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('products')}
          activeOpacity={0.7}
        >
          <View
            style={[styles.navIconBg, activeTab === 'products' ? styles.navIconBgActive : null]}
          >
            <Tag size={20} color={activeTab === 'products' ? '#CF8309' : '#758494'} />
          </View>
          <Text style={[styles.navText, activeTab === 'products' ? styles.navTextActive : null]}>
            Produtos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('profile')}
          activeOpacity={0.7}
        >
          <View style={[styles.navIconBg, activeTab === 'profile' ? styles.navIconBgActive : null]}>
            <User size={20} color={activeTab === 'profile' ? '#CF8309' : '#758494'} />
          </View>
          <Text style={[styles.navText, activeTab === 'profile' ? styles.navTextActive : null]}>
            Perfil
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  header: {
    backgroundColor: '#CF8309',
    paddingTop: Platform.OS === 'ios' ? 12 : 36,
    paddingBottom: 40,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    marginRight: 10,
    padding: 2,
  },
  headerSub: {
    fontSize: 9,
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.7)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badgeDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ef4444',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  tabContent: {
    marginTop: -20,
    paddingHorizontal: 14,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  kpiCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: '48%',
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  kpiIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  kpiLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#758494',
    lineHeight: 14,
  },
  kpiValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#191E24',
    marginTop: 4,
  },
  sectionContainer: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#191E24',
    marginBottom: 12,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  actionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: '48%',
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E6EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  actionIconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#191E24',
    lineHeight: 14,
  },
  chartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  badgeSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeSuccessText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginLeft: 2,
  },
  chartContainer: {
    height: 160,
    justifyContent: 'flex-end',
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100%',
    paddingHorizontal: 8,
  },
  chartBarCol: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    height: 100,
    width: 14,
    backgroundColor: '#F4F5F7',
    borderRadius: 7,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: '#CF8309',
    borderRadius: 7,
  },
  chartMonthLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#758494',
    marginTop: 6,
  },
  chartValLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#191E24',
    marginTop: 2,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#E2E6EA',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#191E24',
    fontSize: 13,
  },
  tableCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderColor: '#E2E6EA',
  },
  tableRowLast: {
    borderBottomWidth: 0,
  },
  tableRowIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  tableRowMain: {
    flex: 1,
    marginRight: 8,
  },
  tableRowTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#191E24',
  },
  tableRowSubtitle: {
    fontSize: 11,
    color: '#758494',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginRight: 6,
  },
  statusBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  rowActionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowActionBtn: {
    backgroundColor: '#F4F5F7',
    borderRadius: 8,
    padding: 6,
  },
  rowActionBtnDestructive: {
    backgroundColor: '#FFEBEE',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  newButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#CF8309',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  newButtonIcon: {
    marginRight: 4,
  },
  newButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    padding: 24,
    color: '#758494',
    fontSize: 13,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F4F5F7',
    borderWidth: 2,
    borderColor: '#E2E6EA',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#191E24',
  },
  profileEmail: {
    fontSize: 13,
    color: '#758494',
    marginTop: 2,
  },
  profileDetails: {
    width: '100%',
    borderTopWidth: 1,
    borderColor: '#E2E6EA',
    paddingTop: 16,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  detailLabel: {
    fontSize: 13,
    color: '#758494',
  },
  detailVal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#191E24',
  },
  editProfileBtn: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CF8309',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  editProfileBtnText: {
    color: '#CF8309',
    fontSize: 14,
    fontWeight: 'bold',
  },
  logoutBtn: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#C62828',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderColor: '#E2E6EA',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  navIconBg: {
    width: 44,
    height: 30,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  navIconBgActive: {
    backgroundColor: '#F9E4BE',
  },
  navText: {
    fontSize: 9,
    fontWeight: '500',
    color: '#758494',
  },
  navTextActive: {
    fontWeight: 'bold',
    color: '#CF8309',
  },
});
