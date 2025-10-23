import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, HStack, Link as ChakraLink } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  return (
    <Container maxW="container.lg" py={8}>
      <HStack spacing={4} mb={6}>
        <ChakraLink as={Link} to="/register">Register</ChakraLink>
        <ChakraLink as={Link} to="/login">Login</ChakraLink>
        <ChakraLink as={Link} to="/">Dashboard</ChakraLink>
      </HStack>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      </Routes>
    </Container>
  );
}
