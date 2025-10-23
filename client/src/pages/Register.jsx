import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, setToken } from '../utils/auth';
import { Box, Button, Container, Heading, FormControl, FormLabel, Input, VStack } from '@chakra-ui/react';
export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, businessName }),
      });
      setToken(data.token);
      navigate('/');
    } catch (err) {
      alert(err.message || JSON.stringify(err));
    }
  }

  return (
    <Container maxW="container.sm">
      <Heading mb={6}>Register</Heading>
      <Box shadow="md" p={8} borderRadius="md">
        <form onSubmit={submit}>
          <FormControl mb={4}>
            <FormLabel>Email</FormLabel>
            <Input value={email} onChange={e => setEmail(e.target.value)} />
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>Password</FormLabel>
            <Input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </FormControl>
          <FormControl mb={6}>
            <FormLabel>Business Name</FormLabel>
            <Input value={businessName} onChange={e => setBusinessName(e.target.value)} />
          </FormControl>
          <Button colorScheme="blue" type="submit">Register</Button>
        </form>
      </Box>
    </Container>
  );
}
