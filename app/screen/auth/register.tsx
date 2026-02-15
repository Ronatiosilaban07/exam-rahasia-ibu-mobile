import { postRegister } from '@/config/action';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'expo-router';
import { ChefHat, Lock, Mail, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as yup from 'yup';
const schema = yup.object({
  fullName: yup.string().required('Nama lengkap wajib diisi'),
  email: yup.string().required('Email wajib diisi').email('Format email tidak valid'),
  password: yup.string().required('Password wajib diisi').min(6, 'Minimal 6 karakter'),
  confirmPassword: yup
    .string()
    .required('Konfirmasi password wajib diisi')
    .oneOf([yup.ref('password')], 'Password tidak cocok'),
}).required();

const RegisterScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  let navigation = useRouter()
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    }
  });

    const onRegister = async (data: any) => {
        setIsLoading(true); 
        try {
        let payload = {
            ...data,
            name: data.fullName
        }
        const response:any = await postRegister(payload);
        console.log('res', response.data);
        
        if (response.data.user) {
            Alert.alert("Berhasil", "Anda berhasil registrasi!");
            navigation.navigate('/screen/auth/login')
        } else {
            Alert.alert("Login Gagal", response.message || "Cek kembali email dan password Anda");
        }
        } catch (error: any) {
        console.error("Login Error:", error);
        Alert.alert(
            "Oops!", 
            error?.response?.data?.message || "Terjadi kesalahan pada server. Silakan coba lagi."
        );
        } finally {
        setIsLoading(false);
        }
    };

  return (
    <SafeAreaView className="flex-1 bg-[#FFF5EE]">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          
          {/* Header Section */}
          <View className="items-center mt-10 mb-6">
            <View className="flex-row items-center justify-center">
              <View className="bg-orange-500 p-2 rounded-xl">
                <ChefHat color="white" size={24} />
              </View>
              <Text className="text-xl font-bold text-[#1F2937] ml-2">RahasiaBunda</Text>
            </View>
            <Text className="text-3xl font-bold text-[#1F2937] mt-6">Daftar Sekarang</Text>
            <Text className="text-gray-500 mt-1">Bergabung dengan komunitas ibu PKK</Text>
          </View>

          {/* Form Card */}
          <View className="mx-6 p-6 bg-white rounded-[30px] shadow-sm border border-gray-50 mb-6">
            
            {/* Field: Nama Lengkap */}
            <View className="mb-4">
              <Text className="text-gray-700 font-semibold mb-1">Nama Lengkap *</Text>
              <Controller
                control={control}
                name="fullName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className={`flex-row items-center bg-white rounded-xl px-4 h-12 border ${errors.fullName ? 'border-red-500' : 'border-gray-200'}`}>
                    <User size={18} color="#9CA3AF" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-800"
                      style={{ color: '#1F2937' }} 
                      placeholderTextColor="#9CA3AF" 
                      placeholder="Nama lengkap Anda"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                    />
                  </View>
                )}
              />
              {errors.fullName && <Text className="text-red-500 text-xs mt-1">{errors.fullName.message}</Text>}
            </View>

            {/* Field: Email */}
            <View className="mb-4">
              <Text className="text-gray-700 font-semibold mb-1">Email *</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className={`flex-row items-center bg-[#EBF2FF] rounded-xl px-4 h-12 border ${errors.email ? 'border-red-500' : 'border-blue-100'}`}>
                    <Mail size={18} color="#6B7280" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-800"
                      style={{ color: '#1F2937' }} 
                      placeholderTextColor="#9CA3AF" 
                      placeholder="ronatio@rahasia.com"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                )}
              />
              {errors.email && <Text className="text-red-500 text-xs mt-1">{errors.email.message}</Text>}
            </View>

            {/* Field: Password */}
            <View className="mb-4">
              <Text className="text-gray-700 font-semibold mb-1">Password *</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className={`flex-row items-center bg-[#EBF2FF] rounded-xl px-4 h-12 border ${errors.password ? 'border-red-500' : 'border-blue-100'}`}>
                    <Lock size={18} color="#6B7280" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-800"
                      style={{ color: '#1F2937' }} 
                      placeholderTextColor="#9CA3AF" 
                      placeholder="******"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      secureTextEntry
                    />
                  </View>
                )}
              />
              {errors.password && <Text className="text-red-500 text-xs mt-1">{errors.password.message}</Text>}
            </View>

            {/* Field: Konfirmasi Password */}
            <View className="mb-6">
              <Text className="text-gray-700 font-semibold mb-1">Konfirmasi Password *</Text>
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className={`flex-row items-center bg-white rounded-xl px-4 h-12 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200'}`}>
                    <Lock size={18} color="#9CA3AF" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-800"
                      placeholder="Masukkan password lagi"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      secureTextEntry
                    />
                  </View>
                )}
              />
              {errors.confirmPassword && <Text className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</Text>}
            </View>

            {/* Button Daftar */}
            <TouchableOpacity 
              onPress={handleSubmit(onRegister)}
              activeOpacity={0.8}
              disabled={isLoading}
              className={`bg-[#FF7A1F] rounded-xl h-12 items-center justify-center shadow-md ${isLoading ? 'opacity-70' : ''}`}
            >
              {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Daftar</Text>}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-500">Sudah punya akun? </Text>
              <TouchableOpacity onPress={()=> navigation.navigate('/screen/auth/login')}>
                <Text className="text-[#FF7A1F] font-bold">Masuk di sini</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;