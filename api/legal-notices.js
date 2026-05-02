import supabase from './_supabase.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { document_id } = req.query;
      let query = supabase.from('legal_notices').select('*');
      
      if (document_id) {
        query = query.eq('document_id', document_id);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { document_id, notice_type, status, content, advocate_notes } = req.body;
      const { data, error } = await supabase
        .from('legal_notices')
        .insert({ document_id, notice_type, status: status || 'draft', content, advocate_notes })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    if (req.method === 'PUT') {
      const { id, status, advocate_notes, dispatch_date } = req.body;
      const updateData = {};
      if (status) updateData.status = status;
      if (advocate_notes) updateData.advocate_notes = advocate_notes;
      if (dispatch_date) updateData.dispatch_date = dispatch_date;
      
      const { data, error } = await supabase
        .from('legal_notices')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
