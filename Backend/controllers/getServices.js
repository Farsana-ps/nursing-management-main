import db from "../config/db.js";


export const getAllCategory = (req,res)=>{
  const sql = "Select * from categories ";
  db.query(sql,(err, result) => {
    if (err) {
      console.error('Error getting products:', err);
      res.status(500).json({ error: 'Error ' });
      return;
    }
    console.log('category successfully fetched');
    res.status(200).json({ data:result });
  });
}

export const getAllNurses = (req,res)=>{

    const sql = "Select * from nurses";
  
    db.query(sql, (err, result) => {
      if (err) {
        console.error('Error getting nurses:', err);
        res.status(500).json({ error: 'Error ' });
        return;
      }
      console.log('nurses retrieved');
      res.status(200).json({ data:result });
    });
}
export const getAllPatients = (req,res)=>{
    const sql = "Select * from patients ";
    db.query(sql,(err, result) => {
      if (err) {
        console.error('Error getting patients:', err);
        res.status(500).json({ error: 'Error ' });
        return;
      }
      console.log('Patients fetched successfully ');
      res.status(200).json({ data:result });
    });
}
export const getAllStaffs = (req,res)=>{
    const sql = "Select * from users ";
    db.query(sql,(err, result) => {
      if (err) {
        console.error('Error getting patients:', err);
        res.status(500).json({ error: 'Error ' });
        return;
      }
      console.log('success');
      res.status(200).json({ data:result });
    });
}



export const getAllCategories = (req, res) => {
  const getAllInvoicesQuery = "SELECT * FROM categories";

  db.query(getAllInvoicesQuery, (error, results) => {
    if (error) {
      console.error('Error retrieving invoices:', error);
      res.status(500).json({ error: 'Error retrieving invoices' });
      return;
    }

    res.status(200).json({ data:results });
  });
}
export const getAllFeedbacks = (req, res) => {
  const query = `
    SELECT 
      f.id,
      f.feedback,
      p.name AS patient_name,
      n.name AS nurse_name
    FROM feedbacks f
    JOIN patients p ON f.patient_id = p.id
    JOIN nurses n ON f.nurse_id = n.id
  `;

  db.query(query, (error, results) => {
    if (error) {
      console.error('Error retrieving feedbacks:', error);
      res.status(500).json({ error: 'Error retrieving feedbacks' });
      return;
    }
    console.log(results);
    
    res.status(200).json({ data: results });
  });
};

export const getFeedbacksByNurseId = (req, res) => {
  const nurseId = req.params.id; 
  const query = `
    SELECT 
      f.id,
      f.feedback,
      p.name AS patient_name,
      n.name AS nurse_name
    FROM feedbacks f
    JOIN patients p ON f.patient_id = p.id
    JOIN nurses n ON f.nurse_id = n.id
    WHERE f.nurse_id = ?
  `;

  db.query(query, [nurseId], (error, results) => {
    if (error) {
      console.error('Error retrieving feedbacks for nurse:', error);
      return res.status(500).json({ error: 'Error retrieving nurse feedbacks' });
    }
    
    res.status(200).json(results);
  });
};

export const getFeedbacksByPatientId = (req, res) => {
  const patientId = req.params.id;

  const query = `
    SELECT * FROM feedbacks WHERE patient_id = ?
  `;

  db.query(query, [patientId], (error, results) => {
    if (error) {
      console.error('Error retrieving patient feedbacks:', error);
      return res.status(500).json({ error: 'Error fetching feedbacks' });
    }

    res.status(200).json(results);
  });
};


export const getDashboardStats = (req, res) => {
  const statsQuery = `
    SELECT 
      (SELECT COUNT(*) FROM nurses) AS total_nurses,
      (SELECT COUNT(*) FROM patients) AS active_patients,
      (SELECT COUNT(*) FROM requests WHERE status = 'pending') AS pending_requests  `;

  db.query(statsQuery, (error, results) => {
    if (error) {
      console.error('Error fetching dashboard stats:', error);
      return res.status(500).json({ error: 'Error retrieving stats' });
    }

    res.status(200).json({ stats: results[0] });
  });
};

export const getNurseJobStats = (req, res) => {
  const nurseId = req.params.nurseId;

  const query = `
    SELECT 
      COUNT(*) AS total_jobs,
      SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_jobs
    FROM requests
    WHERE nurse_id = ?
  `;

  db.query(query, [nurseId], (error, results) => {
    if (error) {
      console.error('Error fetching nurse job stats:', error);
      return res.status(500).json({ error: 'Failed to fetch job stats' });
    }

    res.status(200).json(results[0]);
  });
};

export const getAllRequests = (req, res) => {
  const sql = "SELECT requests.*, categories.name AS service_name, patients.name AS patient_name FROM requests \
              LEFT JOIN categories ON requests.service = categories.id \
              LEFT JOIN patients ON requests.patient_id = patients.id";

  db.query(sql, (error, results) => {
    if (error) {
      console.error('Error retrieving requests:', error);
      res.status(500).json({ error: 'Error retrieving requests' });
      return;
    }

    res.status(200).json({ data: results });
  })}

