import React, { useEffect, useState } from 'react';
import { apiFetch, clearToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, FormControl, Heading, Input, List, ListItem, HStack, Spacer } from '@chakra-ui/react';

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState([]);
  const [newName, setNewName] = useState('');
  const navigate = useNavigate();

  async function load() {
    try {
      const data = await apiFetch('/api/campaigns');
      setCampaigns(data);
    } catch (err) {
      alert(err.message || JSON.stringify(err));
      if (err.message && err.message.toLowerCase().includes('token')) {
        clearToken();
        navigate('/login');
      }
    }
  }

  useEffect(() => { load(); }, []);

  async function createCampaign(e) {
    e.preventDefault();
    if (!newName) return;
    try {
      await apiFetch('/api/campaigns', { method: 'POST', body: JSON.stringify({ campaignName: newName }) });
      setNewName('');
      load();
    } catch (err) { alert(err.message || JSON.stringify(err)); }
  }

  async function deleteCampaign(id) {
    try {
      await apiFetch(`/api/campaigns/${id}`, { method: 'DELETE' });
      load();
    } catch (err) { alert(err.message || JSON.stringify(err)); }
  }

  return (
    <Container>
      <Heading mb={4}>Your Dashboard</Heading>

      <Box mb={6}>
        <form onSubmit={createCampaign}>
          <FormControl display="flex">
            <Input value={newName} onChange={e => setNewName(e.target.value)} placeholder="New campaign name" />
            <Button ml={2} colorScheme="blue" type="submit">Create</Button>
          </FormControl>
        </form>
      </Box>

      {campaigns.length === 0 ? (
        <Box>No campaigns yet</Box>
      ) : (
        <List spacing={3}>
          {campaigns.map(c => (
            <ListItem key={c._id}>
              <HStack>
                <Box>{c.campaignName} - {c.status}</Box>
                <Spacer />
                <Button colorScheme="red" size="sm" onClick={() => deleteCampaign(c._id)}>Delete</Button>
              </HStack>
            </ListItem>
          ))}
        </List>
      )}
    </Container>
  );
}
