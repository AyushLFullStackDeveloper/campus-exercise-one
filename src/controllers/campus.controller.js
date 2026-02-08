const campusService = require('../service/service');

// GET campus by ID
const fetchCampusById = async (req, res) => {
  try {
    const campus = await campusService.getCampusById(req.params.id);

    if (!campus) {
      return res.status(404).json({
        success: false,
        message: 'Campus not found'
      });
    }

    res.status(200).json({
      success: true,
      data: campus
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
// GET campuses with pagination
const fetchCampuses = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await campusService.getCampuses(page, limit);

    res.status(200).json({
      success: true,
      message: 'Campus list fetched successfully',
      total: result.total,
      page: result.page,
      limit: result.limit,
      data: result.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};


module.exports = {
  fetchCampuses,
  fetchCampusById
};
