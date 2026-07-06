import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  SafeAreaView,
  Platform,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Search, PlusCircle, Edit2, X } from 'lucide-react-native';

interface Servico {
  id: number;
  nome: string;
  categoria: string;
  preco: string;
  status: string;
}

const INITIAL: Servico[] = [
  { id: 1, nome: 'Hospedagem Premium', categoria: 'Hotel', preco: 'R$ 450/noite', status: 'ativo' },
  { id: 2, nome: 'Transfer Aeroporto', categoria: 'Transporte', preco: 'R$ 120', status: 'ativo' },
  { id: 3, nome: 'Seguro Viagem Nacional', categoria: 'Seguro viagem', preco: 'R$ 89', status: 'ativo' },
  { id: 4, nome: 'Guia Turístico Particular', categoria: 'Guia turístico', preco: 'R$ 300/dia', status: 'inativo' },
  { id: 5, nome: 'Passeio de Barco', categoria: 'Passeio', preco: 'R$ 180', status: 'ativo' },
  { id: 6, nome: 'Aluguel de Carro', categoria: 'Transporte', preco: 'R$ 200/dia', status: 'ativo' },
];

const CATEGORIAS = ['Hotel', 'Transporte', 'Seguro viagem', 'Guia turístico', 'Passeio'];

const STATUS_COLOR: Record<string, { bg: string; text: string }> = {
  ativo: { bg: '#E8F5E9', text: '#2E7D32' },
  inativo: { bg: '#EEEEEE', text: '#616161' },
};

export default function Servicos() {
  const router = useRouter();
  const [servicos, setServicos] = useState<Servico[]>(INITIAL);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Servico | null>(null);
  const [form, setForm] = useState({ nome: '', categoria: 'Hotel', preco: '', status: 'ativo' });

  const filtered = servicos.filter(
    (s) =>
      s.nome.toLowerCase().includes(search.toLowerCase()) ||
      s.categoria.toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => {
    setEditing(null);
    setForm({ nome: '', categoria: 'Hotel', preco: '', status: 'ativo' });
    setModal(true);
  };

  const openEdit = (s: Servico) => {
    setEditing(s);
    setForm({ nome: s.nome, categoria: s.categoria, preco: s.preco, status: s.status });
    setModal(true);
  };

  const save = () => {
    if (!form.nome.trim() || !form.preco.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (editing) {
      setServicos((prev) => prev.map((s) => (s.id === editing.id ? { ...s, ...form } : s)));
    } else {
      setServicos((prev) => [...prev, { id: Date.now(), ...form }]);
    }
    setModal(false);
  };

  const toggleStatus = (id: number) => {
    setServicos((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === 'ativo' ? 'inativo' : 'ativo' } : s))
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
          <Text style={styles.headerTitle}>Serviços Disponíveis</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Controls */}
        <View style={styles.controlRow}>
          <View style={styles.searchWrapper}>
            <Search size={16} color="#758494" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar serviço..."
              placeholderTextColor="#758494"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.newButton} onPress={openNew}>
            <PlusCircle size={16} color="#ffffff" style={{ marginRight: 6 }} />
            <Text style={styles.newButtonText}>Novo</Text>
          </TouchableOpacity>
        </View>

        {/* List */}
        <View style={styles.listContainer}>
          {filtered.map((item) => {
            const s = STATUS_COLOR[item.status] || { bg: '#EEEEEE', text: '#616161' };
            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.headerText}>
                    <Text style={styles.cardTitle}>{item.nome}</Text>
                    <Text style={styles.cardCategory}>{item.categoria}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleStatus(item.id)}
                    style={[styles.statusBadge, { backgroundColor: s.bg }]}
                  >
                    <Text style={[styles.statusBadgeText, { color: s.text }]}>
                      {item.status.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.cardPrice}>{item.preco}</Text>
                  <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(item)}>
                    <Edit2 size={12} color="#CF8309" style={{ marginRight: 4 }} />
                    <Text style={styles.editBtnText}>Editar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
          {filtered.length === 0 && (
            <Text style={styles.emptyText}>Nenhum serviço encontrado.</Text>
          )}
        </View>
      </ScrollView>

      {/* Form Modal */}
      <Modal visible={modal} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalCard}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editing ? 'Editar Serviço' : 'Adicionar Serviço'}
              </Text>
              <TouchableOpacity onPress={() => setModal(false)}>
                <X size={20} color="#191E24" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.formScroll}>
              <Text style={styles.formLabel}>Nome do Serviço *</Text>
              <TextInput
                style={styles.formInput}
                placeholder="Ex: Hospedagem Premium"
                value={form.nome}
                onChangeText={(val) => setForm((f) => ({ ...f, nome: val }))}
              />
              <Text style={styles.formLabel}>Categoria</Text>
              <View style={styles.categorySelectContainer}>
                {CATEGORIAS.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryOption,
                      form.categoria === cat ? styles.categoryOptionActive : null,
                    ]}
                    onPress={() => setForm((f) => ({ ...f, categoria: cat }))}
                  >
                    <Text
                      style={[
                        styles.categoryOptionText,
                        form.categoria === cat ? styles.categoryOptionTextActive : null,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.formLabel}>Preço / Tarifa *</Text>
              <TextInput
                style={styles.formInput}
                placeholder="Ex: R$ 450/noite ou R$ 120"
                value={form.preco}
                onChangeText={(val) => setForm((f) => ({ ...f, preco: val }))}
              />
              <TouchableOpacity style={styles.saveButton} onPress={save}>
                <Text style={styles.saveButtonText}>Salvar Serviço</Text>
              </TouchableOpacity>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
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
  scrollContent: {
    padding: 14,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  searchWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#E2E6EA',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 42,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    color: '#191E24',
    fontSize: 13,
  },
  newButton: {
    backgroundColor: '#CF8309',
    borderRadius: 10,
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  newButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  listContainer: {
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerText: {
    flex: 1,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#191E24',
  },
  cardCategory: {
    fontSize: 12,
    color: '#758494',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#F4F5F7',
    paddingTop: 10,
  },
  cardPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#CF8309',
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#F9E4BE',
  },
  editBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#CF8309',
  },
  emptyText: {
    textAlign: 'center',
    padding: 24,
    color: '#758494',
    fontSize: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#E2E6EA',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#191E24',
  },
  formScroll: {
    maxHeight: 400,
  },
  formLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#758494',
    marginBottom: 6,
    marginTop: 10,
  },
  formInput: {
    backgroundColor: '#F4F5F7',
    borderWidth: 1,
    borderColor: '#E2E6EA',
    borderRadius: 8,
    height: 44,
    paddingHorizontal: 12,
    color: '#191E24',
    fontSize: 13,
    marginBottom: 10,
  },
  categorySelectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  categoryOption: {
    borderWidth: 1,
    borderColor: '#E2E6EA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryOptionActive: {
    backgroundColor: '#F9E4BE',
    borderColor: '#CF8309',
  },
  categoryOptionText: {
    fontSize: 12,
    color: '#191E24',
  },
  categoryOptionTextActive: {
    color: '#CF8309',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#CF8309',
    borderRadius: 10,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
