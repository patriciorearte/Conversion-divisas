import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Grid, TextField, Select, MenuItem, Button } from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';

function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState(null);

  const handleConvert = async () => {
  try {
    const url = `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`;
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (data && data.rates && data.rates[toCurrency]) {
      setResult(data.rates[toCurrency]);
    } else {
      setResult(null);
    }

  } catch (error) {
    console.error("Error en la conversión:", error);
    setResult(null);
  }
};

  return (
    <Container maxWidth="sm" sx={{ marginTop: 8, padding: 4, borderRadius: 2, boxShadow: 3, backgroundColor: 'white' }}>
      <Typography variant="h4" align="center" gutterBottom fontWeight={600}>
        Conversor de Moneda 💰
      </Typography>
      <hr />

      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={5}>
          <TextField
            label="Cantidad"
            type="number"
            fullWidth
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Select fullWidth value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} sx={{ mt: 2 }}>
            <MenuItem value="USD">USD</MenuItem>
            <MenuItem value="EUR">EUR</MenuItem>

          </Select>
        </Grid>

        <Grid item xs={12} md={2} textAlign="center">
          <SwapHorizIcon color="primary" sx={{ fontSize: 40 }} />
        </Grid>

        <Grid item xs={12} md={5}>
          <Select fullWidth value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            <MenuItem value="USD">USD</MenuItem>
            <MenuItem value="EUR">EUR</MenuItem>
            <MenuItem value="ARS">ARS</MenuItem>
            <MenuItem value="BRL">BRL</MenuItem>
          </Select>
        </Grid>
      </Grid>

      <Box textAlign="center" mt={4}>
        <Button variant="contained" onClick={handleConvert}>Convertir</Button>
      </Box>

      {result !== null && (
        <Box textAlign="center" mt={4} p={2} bgcolor="#e3f2fd" borderRadius={1}>
          <Typography variant="h5" color="primary">
            {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
          </Typography>
        </Box>
      )}
    </Container>
  );
}

export default CurrencyConverter;
