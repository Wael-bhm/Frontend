// Runtime configuration. Overwritten at deploy time on the frontend EC2
// (see terraform/user_data/frontend.sh.tftpl) so the same build can
// target any ALB DNS without rebuilding.
window.__env = {
  apiUrl: 'http://localhost:3000'
};
