#!/bin/bash
sudo -u postgres psql -d hospital_system -c "GRANT ALL ON SCHEMA public TO appuser;"
sudo -u postgres psql -d hospital_system -c "GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO appuser;"
sudo -u postgres psql -d hospital_system -c "GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO appuser;"
