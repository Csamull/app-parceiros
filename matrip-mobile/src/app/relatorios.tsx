import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, DollarSign, ShoppingBag, MapPin, TrendingUp, BarChart2 } from 'lucide-react-native';

const VENDAS_MES = [
  { month: 'Out', vendas: 42000 },
  { month: 'Nov', vendas: 68000 },
  { month: 'Dez', vendas: 55000 },
  { month: 'Jan', vendas: 90000 },
  { month: 'Fev', vendas: 78000 },
  { month: 'Mar', vendas: 112000 },
];

const DESTINOS = [
  { nome: 'Fernando de Noronha', vendas: 45 },
  { nome: 'Gramado', vendas: 38 },
  { nome: 'Cancún', vendas: 32 },
  { nome: 'Salvador', vendas: 28 },
  { nome: 'Paris', vendas: 22 },
];

const PERIODOS = ['Último mês', 'Últimos 3 meses', 'Últimos 6 meses', 'Último ano'];

export default function Relatorios() {
  const router = useRouter();
  const [periodo, setPeriodo] = useState('Últimos 6 meses');

  const totalVendas = 'R$ 445.000';
  const totalPedidos = 165;

  const renderSalesChart = () => {
    const maxVal = Math.max(...VENDAS_MES.map((v) => v.vendas));
    return (
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Vendas por mês</Text>
        <View style={styles.chartContainer}>
          {VENDAS_MES.map((item, idx) => {
            const barHeight = (item.vendas / maxVal) * 100;
            return (
              <View key={idx} style={styles.chartCol}>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { height: `${barHeight}%` }]} />
                </View>
                <Text style={styles.monthLabel}>{item.month}</Text>
                <Text style={styles.valLabel}>R$ {(item.vendas / 1000).toFixed(0)}k</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const renderDestinations = () => {
    const maxVal = Math.max(...DESTINOS.map((d) => d.vendas));
    return (
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Destinos mais vendidos</Text>
        <View style={styles.destList}>
          {DESTINOS.map((item, idx) => {
            const widthPercent = (item.vendas / maxVal) * 100;
            return (
              <View key={idx} style={styles.destRow}>
                <Text style={styles.destName} numberOfLines={1}>
                  {item.nome}
                </Text>
                <View style={styles.barProgressTrack}>
                  <View style={[styles.barProgressFill, { width: `${widthPercent}%` }]} />
                </View>
                <Text style={styles.destValue}>{item.vendas}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={18} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Relatórios Executivos</Text>
        </View>
      </View>

      {/* Period selector */}
      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {PERIODOS.map((p) => {
            const isActive = periodo === p;
            return (
              <TouchableOpacity
                key={p}
                style={[styles.filterBtn, isActive ? styles.filterBtnActive : null]}
                onPress={() => setPeriodo(p)}
              >
                <Text style={[styles.filterBtnText, isActive ? styles.filterBtnTextActive : null]}>
                  {p}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* KPIs */}
        <View style={styles.kpiGrid}>
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconWrapper, { backgroundColor: '#E8F5E9' }]}>
              <DollarSign size={18} color="#2E7D32" />
            </View>
            <Text style={styles.kpiLabel}>Total de Vendas</Text>
            <Text style={styles.kpiValue}>{totalVendas}</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconWrapper, { backgroundColor: '#F3E5F5' }]}>
              <ShoppingBag size={18} color="#9C27B0" />
            </View>
            <Text style={styles.kpiLabel}>Nº de Pedidos</Text>
            <Text style={styles.kpiValue}>{totalPedidos}</Text>
          </View>
        </View>

        {/* Charts */}
        {renderSalesChart()}
        {renderDestinations()}
      </ScrollView>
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
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 6,
    marginRight: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  filterBar: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderColor: '#E2E6EA',
    paddingVertical: 10,
  },
  filterScroll: {
    paddingHorizontal: 14,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 14,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F4F5F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBtnActive: {
    backgroundColor: '#CF8309',
  },
  filterBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#758494',
  },
  filterBtnTextActive: {
    color: '#ffffff',
  },
  scrollContent: {
    padding: 14,
  },
  kpiGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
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
    fontSize: 11,
    fontWeight: 'bold',
    color: '#758494',
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#191E24',
    marginTop: 4,
  },
  chartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  chartTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#191E24',
    marginBottom: 16,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
    paddingHorizontal: 8,
  },
  chartCol: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    height: 90,
    width: 12,
    backgroundColor: '#F4F5F7',
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: '#CF8309',
    borderRadius: 6,
  },
  monthLabel: {
    fontSize: 10,
    color: '#758494',
    marginTop: 6,
  },
  valLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#191E24',
    marginTop: 2,
  },
  destList: {
    gap: 12,
  },
  destRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
  },
  destName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#191E24',
    width: 120,
  },
  barProgressTrack: {
    flex: 1,
    height: 10,
    backgroundColor: '#F4F5F7',
    borderRadius: 5,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  barProgressFill: {
    height: '100%',
    backgroundColor: '#CF8309',
    borderRadius: 5,
  },
  destValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#191E24',
    width: 30,
    textAlign: 'right',
  },
});
