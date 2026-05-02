import supabase from './_supabase.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { document_id } = req.query;
      let query = supabase.from('risks').select('*');
      
      if (document_id) {
        query = query.eq('document_id', document_id);
      }
      
      const { data, error } = await query.order('severity', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { document_id, risk_type, severity, title, description, clause_reference, page_number } = req.body;
      const { data, error } = await supabase
        .from('risks')
        .insert({ document_id, risk_type, severity, title, description, clause_reference, page_number })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
