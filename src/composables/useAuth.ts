import { computed, ref } from 'vue'
import { users, type User } from '@/data/users'

const currentUser = ref<User | null>(null)

export function useAuth() {
  const isAuthenticated = computed(() => !!currentUser.value)

  function normalizeEmail(email: string) {
    return email.trim().toLowerCase()
  }

  function findUser(email: string) {
    return users.find(
      u => u.email.toLowerCase() === normalizeEmail(email)
    )
  }

  // =========================
  // LOGIN
  // =========================
  function login(email: string, password: string) {
    const user = findUser(email)

    if (!user || user.password !== password) {
      return {
        success: false,
        message: 'E-mail ou senha inválidos'
      }
    }

    currentUser.value = user

    return {
      success: true,
      message: 'Login realizado com sucesso'
    }
  }

  // =========================
  // REGISTER
  // =========================
  function register(name: string, email: string, password: string) {
    const existingUser = findUser(email)

    if (existingUser) {
      return {
        success: false,
        message: 'E-mail já cadastrado'
      }
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizeEmail(email),
      password,
      collection: []
    }

    users.push(newUser)
    currentUser.value = newUser

    return {
      success: true,
      message: 'Conta criada com sucesso'
    }
  }

  // =========================
  // LOGOUT
  // =========================
  function logout() {
    currentUser.value = null
  }

  // =========================
  // RESET PASSWORD
  // =========================
  function resetPassword(email: string, newPassword: string) {
    const user = findUser(email)

    if (!user) {
      return {
        success: false,
        message: 'Usuário não encontrado'
      }
    }

    user.password = newPassword

    return {
      success: true,
      message: 'Senha atualizada com sucesso'
    }
  }

  // Simula envio de link de redefinição (não envia e-mail real)
  function sendResetLink(email: string) {
    const user = findUser(email)
    return !!user
  }

  // =========================
  // UPDATE PROFILE
  // =========================
  function updateProfile(name: string, email: string) {
    if (!currentUser.value) {
      return {
        success: false,
        message: 'Usuário não autenticado'
      }
    }

    const emailExists = users.find(
      u =>
        u.email.toLowerCase() === normalizeEmail(email) &&
        u.id !== currentUser.value!.id
    )

    if (emailExists) {
      return {
        success: false,
        message: 'E-mail já está em uso'
      }
    }

    currentUser.value.name = name
    currentUser.value.email = normalizeEmail(email)

    return {
      success: true,
      message: 'Perfil atualizado'
    }
  }

  // =========================
  // WRAPPERS (opcional)
  // =========================
  function cadastrar(name: string, email: string, password: string) {
    return register(name, email, password)
  }

  function resetarSenha(email: string, newPassword: string) {
    return resetPassword(email, newPassword)
  }
  function enviarLinkReset(email: string) {
    return sendResetLink(email)
  }

  return {
    currentUser,
    isAuthenticated,

    login,
    register,
    logout,
    resetPassword,
    updateProfile,

    cadastrar,
    resetarSenha
    ,sendResetLink,
    enviarLinkReset
  }
}
