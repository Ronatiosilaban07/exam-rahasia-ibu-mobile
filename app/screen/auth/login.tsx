import { postLogin } from '@/config/action';
import { useAuth } from '@/context/Auth';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'expo-router';
import { ChefHat, Lock, Mail } from 'lucide-react-native';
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
// 1. Definisikan Schema Validasi
const schema = yup.object({
  email: yup
    .string()
    .required('Email wajib diisi')
    .email('Format email tidak valid'),
  password: yup
    .string()
    .required('Password wajib diisi')
    .min(6, 'Password minimal 6 karakter'),
}).required();

const LoginScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
   let { login, token }  = useAuth()
   let navigation = useRouter()
  const { 
    control, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    }
  });

const onSubmit = async (data: any) => {
    setIsLoading(true); 
    try {
      const response:any = await postLogin(data);
      console.log('res', response.data);
      
      if (response.data.user) {
        Alert.alert("Berhasil", "Anda berhasil masuk!");
        login(response.data.token, response.data.user)
        navigation.replace('/screen/dashboard')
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
      setIsLoading(false); // Matikan loading apa pun hasilnya
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FFF5EE]">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          
          {/* Header Logo */}
          <View className="items-center mt-16 mb-8">
            <View className="flex-row items-center justify-center">
              <View className="bg-orange-500 p-2 rounded-xl">
                 <ChefHat color="white" size={28} /> 
              </View>
              <Text className="text-2xl font-bold text-[#1F2937] ml-2">RahasiaBunda</Text>
            </View>
            
            <Text className="text-3xl font-bold text-[#1F2937] mt-6 text-center">Selamat Datang Kembali</Text>
            <Text className="text-gray-500 mt-2">Masuk ke akun Anda untuk melanjutkan</Text>
          </View>

          {/* Card Input */}
          <View className="mx-6 p-8 bg-white rounded-[30px] shadow-sm border border-gray-50">
            
            {/* Input Email */}
            <View className="mb-5">
              <Text className="text-gray-700 font-semibold mb-2">Email</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View 
                    className={`flex-row items-center bg-[#EBF2FF] rounded-xl px-4 h-14 border ${
                      errors.email ? 'border-red-500' : 'border-blue-100'
                    }`}
                  >
                    <Mail size={20} color={errors.email ? "#EF4444" : "#6B7280"} />
                    <TextInput
                      className="flex-1 ml-3 text-gray-800"
                      style={{ color: '#1F2937' }} 
                      placeholderTextColor="#9CA3AF" 
                      placeholder="Masukkan email"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                )}
              />
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</Text>
              )}
            </View>

            {/* Input Password */}
            <View className="mb-8">
              <Text className="text-gray-700 font-semibold mb-2">Password</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View 
                    className={`flex-row items-center bg-[#EBF2FF] rounded-xl px-4 h-14 border ${
                      errors.password ? 'border-red-500' : 'border-blue-100'
                    }`}
                  >
                    <Lock size={20} color={errors.password ? "#EF4444" : "#6B7280"} />
                    <TextInput
                      className="flex-1 ml-3 text-gray-800"
                      style={{ color: '#1F2937' }} 
                      placeholderTextColor="#9CA3AF" 
                      placeholder="Masukkan password"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      secureTextEntry
                    />
                  </View>
                )}
              />
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1 ml-1">{errors.password.message}</Text>
              )}
            </View>

            <TouchableOpacity 
              onPress={handleSubmit(onSubmit)}
              activeOpacity={0.8}
              disabled={isLoading} // Disable tombol saat sedang loading
              className={`rounded-xl h-14 items-center justify-center shadow-lg ${
                isLoading ? 'bg-orange-300' : 'bg-[#FF7A1F] shadow-orange-300'
              }`}
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-lg">Masuk</Text>
              )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-500">Belum punya akun? </Text>
              <TouchableOpacity onPress={()=> navigation.navigate('/screen/auth/register')}>
                <Text className="text-[#FF7A1F] font-bold">Daftar sekarang</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;