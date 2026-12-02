// საერთო შეცდომების დამუშავება ყველა როუტისთვის
function handleError(res, err) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'ვალიდაციის შეცდომა',
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: `არასწორი ${err.path}: ${err.value}` });
  }
  if (err.code === 11000) {
    return res.status(409).json({
      message: 'ასეთი ჩანაწერი უკვე არსებობს',
      fields: Object.keys(err.keyValue || {}),
    });
  }
  console.error(err);
  return res.status(500).json({ message: 'სერვერის შეცდომა' });
}

module.exports = handleError;
