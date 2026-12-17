-- StayDesk database schema (SQLite). GENERATED FILE - do not edit by hand.
-- Source of truth: backend/database/db.ts and backend/database/moduleSchemas.ts.
-- Regenerate with: npm run db:schema

CREATE TABLE account_deletion_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      reason TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
      review_note TEXT NOT NULL DEFAULT '',
      reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL,
      reviewed_at TEXT
    );

CREATE TABLE admin_signup_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      requested_property_id TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
      reviewer_note TEXT,
      assigned_property_id INTEGER,
      created_at TEXT NOT NULL,
      reviewed_at TEXT,
      FOREIGN KEY (assigned_property_id) REFERENCES properties(id) ON DELETE SET NULL
    );

CREATE TABLE app_deletion_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reason TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
    review_note TEXT,
    reviewed_by INTEGER REFERENCES platform_operators(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    reviewed_at TEXT
  );

CREATE TABLE audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      action TEXT NOT NULL,
      details TEXT,
      ip TEXT,
      created_at TEXT NOT NULL
    );

CREATE TABLE beds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room_id INTEGER NOT NULL,
      bed_number TEXT NOT NULL,
      status TEXT DEFAULT 'vacant' CHECK(status IN ('vacant', 'occupied', 'maintenance')), public_id TEXT,
      FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
      UNIQUE(room_id, bed_number)
    );

CREATE TABLE complaints (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      tenant_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT DEFAULT 'General',
      priority TEXT DEFAULT 'medium' CHECK(priority IN ('low', 'medium', 'high', 'urgent')),
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'in_progress', 'resolved')),
      resolution_note TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT, public_id TEXT,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    );

CREATE TABLE device_push_tokens (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    platform TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

CREATE TABLE expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      category TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL, public_id TEXT, updated_at TEXT,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
    );

CREATE TABLE idempotency_keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    key TEXT NOT NULL,
    method TEXT NOT NULL,
    path TEXT NOT NULL,
    request_hash TEXT NOT NULL,
    status_code INTEGER NOT NULL,
    response_body TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(user_id, key)
  );

CREATE TABLE notices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      priority TEXT DEFAULT 'normal',
      created_at TEXT NOT NULL, public_id TEXT, updated_at TEXT,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
    );

CREATE TABLE password_resets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    code_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    used_at TEXT,
    created_at TEXT NOT NULL
  );

CREATE TABLE payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      tenant_id INTEGER NOT NULL,
      period TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL,
      method TEXT NOT NULL CHECK(method IN ('UPI', 'Cash', 'Bank transfer', 'Cheque', 'Other')),
      ref TEXT NOT NULL,
      receipt_no TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'paid',
      created_at TEXT NOT NULL,
      review_note TEXT,
      reviewed_at TEXT,
      reviewed_by INTEGER, public_id TEXT, updated_at TEXT,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    );

CREATE TABLE platform_operators (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    token_version INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  );

CREATE TABLE properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      address TEXT,
      city TEXT,
      phone TEXT,
      email TEXT,
      upi_id TEXT,
      bank_account_name TEXT,
      bank_account_number TEXT,
      bank_ifsc TEXT,
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'archived')),
      admin_id INTEGER,
      created_at TEXT NOT NULL, public_id TEXT,
      FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE SET NULL
    );

CREATE TABLE property_sharing_rents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      capacity INTEGER NOT NULL CHECK(capacity >= 1 AND capacity <= 12),
      rent_per_bed REAL NOT NULL CHECK(rent_per_bed >= 0),
      updated_at TEXT NOT NULL,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      UNIQUE(property_id, capacity)
    );

CREATE TABLE refresh_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      family_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      token_version INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      revoked_at TEXT,
      replaced_by_id INTEGER,
      user_agent TEXT,
      ip TEXT
    );

CREATE TABLE rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      room_number TEXT NOT NULL,
      floor INTEGER DEFAULT 1,
      capacity INTEGER NOT NULL DEFAULT 2,
      rent_per_bed REAL DEFAULT 6000,
      room_type TEXT DEFAULT 'Non-AC',
      has_bathroom INTEGER DEFAULT 1,
      created_at TEXT NOT NULL, public_id TEXT, updated_at TEXT,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      UNIQUE(property_id, room_number)
    );

CREATE TABLE stay_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      tenant_id INTEGER NOT NULL,
      request_type TEXT NOT NULL CHECK(request_type IN ('Bed Change', 'Room Change', 'Visitor', 'Move Out')),
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      target_date TEXT,
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'in_progress', 'approved', 'rejected', 'completed')),
      admin_remark TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT, public_id TEXT,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    );

CREATE TABLE tenant_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    id_type TEXT NOT NULL,
    id_detail TEXT NOT NULL,
    email_token_hash TEXT,
    email_token_expires_at TEXT,
    email_verified_at TEXT,
    identity_verified_at TEXT,
    identity_verified_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
    review_note TEXT,
    reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reviewed_at TEXT,
    tenant_id INTEGER,
    created_at TEXT NOT NULL
  );

CREATE TABLE tenant_invitations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    code_hash TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    revoked_at TEXT,
    consumed_at TEXT
  );

CREATE TABLE tenants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      property_id INTEGER NOT NULL,
      room_id INTEGER NOT NULL,
      bed_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      id_type TEXT DEFAULT 'Not recorded',
      id_detail TEXT,
      emergency_name TEXT,
      emergency_phone TEXT,
      share_contact INTEGER DEFAULT 0,
      rent REAL NOT NULL,
      deposit REAL DEFAULT 0,
      joined_date TEXT NOT NULL,
      checkout_date TEXT,
      status TEXT DEFAULT 'active' CHECK(status IN ('active', 'checkedout')),
      created_at TEXT NOT NULL, public_id TEXT, updated_at TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      FOREIGN KEY (room_id) REFERENCES rooms(id),
      FOREIGN KEY (bed_id) REFERENCES beds(id)
    );

CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('superadmin', 'admin', 'tenant')),
      phone TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      token_version INTEGER NOT NULL DEFAULT 1,
      permissions TEXT,
      created_at TEXT NOT NULL
    , public_id TEXT);

CREATE UNIQUE INDEX idx_account_deletion_pending_user
      ON account_deletion_requests(user_id) WHERE status = 'pending';

CREATE UNIQUE INDEX idx_app_deletion_one_pending
    ON app_deletion_requests(user_id) WHERE status = 'pending';

CREATE UNIQUE INDEX idx_beds_public_id ON beds(public_id);

CREATE INDEX idx_beds_room ON beds(room_id);

CREATE INDEX idx_complaints_property ON complaints(property_id);

CREATE INDEX idx_complaints_property_status_created ON complaints(property_id, status, created_at);

CREATE UNIQUE INDEX idx_complaints_public_id ON complaints(public_id);

CREATE INDEX idx_complaints_updated_at ON complaints(updated_at, id);

CREATE INDEX idx_device_push_tokens_user ON device_push_tokens(user_id);

CREATE INDEX idx_expenses_property ON expenses(property_id);

CREATE INDEX idx_expenses_property_date ON expenses(property_id, date);

CREATE UNIQUE INDEX idx_expenses_public_id ON expenses(public_id);

CREATE INDEX idx_expenses_updated_at ON expenses(updated_at, id);

CREATE INDEX idx_idempotency_created ON idempotency_keys(created_at);

CREATE UNIQUE INDEX idx_notices_public_id ON notices(public_id);

CREATE INDEX idx_notices_updated_at ON notices(updated_at, id);

CREATE INDEX idx_password_resets_user ON password_resets(user_id, id);

CREATE INDEX idx_payments_period ON payments(period);

CREATE INDEX idx_payments_property ON payments(property_id);

CREATE INDEX idx_payments_property_period_tenant ON payments(property_id, period, tenant_id);

CREATE UNIQUE INDEX idx_payments_public_id ON payments(public_id);

CREATE INDEX idx_payments_updated_at ON payments(updated_at, id);

CREATE UNIQUE INDEX idx_properties_public_id ON properties(public_id);

CREATE INDEX idx_refresh_tokens_family ON refresh_tokens(family_id);

CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);

CREATE INDEX idx_rooms_property ON rooms(property_id);

CREATE UNIQUE INDEX idx_rooms_public_id ON rooms(public_id);

CREATE INDEX idx_rooms_updated_at ON rooms(updated_at, id);

CREATE INDEX idx_sharing_rents_property ON property_sharing_rents(property_id);

CREATE INDEX idx_stay_requests_property ON stay_requests(property_id);

CREATE UNIQUE INDEX idx_stay_requests_public_id ON stay_requests(public_id);

CREATE INDEX idx_stay_requests_tenant ON stay_requests(tenant_id);

CREATE INDEX idx_stay_requests_updated_at ON stay_requests(updated_at, id);

CREATE UNIQUE INDEX idx_tenant_applications_pending_email
    ON tenant_applications(email) WHERE status = 'pending';

CREATE INDEX idx_tenant_applications_property ON tenant_applications(property_id, id);

CREATE INDEX idx_tenant_invitations_property ON tenant_invitations(property_id, id);

CREATE INDEX idx_tenants_bed_dates ON tenants(bed_id, joined_date, checkout_date);

CREATE INDEX idx_tenants_property ON tenants(property_id);

CREATE INDEX idx_tenants_property_status ON tenants(property_id, status);

CREATE UNIQUE INDEX idx_tenants_public_id ON tenants(public_id);

CREATE INDEX idx_tenants_room ON tenants(room_id);

CREATE INDEX idx_tenants_updated_at ON tenants(updated_at, id);

CREATE INDEX idx_tenants_user ON tenants(user_id);

CREATE UNIQUE INDEX idx_users_public_id ON users(public_id);

CREATE TRIGGER trg_beds_public_id AFTER INSERT ON beds
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE beds SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_complaints_public_id AFTER INSERT ON complaints
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE complaints SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_complaints_updated_at_insert AFTER INSERT ON complaints
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE complaints SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_complaints_updated_at_update AFTER UPDATE ON complaints
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE complaints SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_expenses_public_id AFTER INSERT ON expenses
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE expenses SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_expenses_updated_at_insert AFTER INSERT ON expenses
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE expenses SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_expenses_updated_at_update AFTER UPDATE ON expenses
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE expenses SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_notices_public_id AFTER INSERT ON notices
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE notices SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_notices_updated_at_insert AFTER INSERT ON notices
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE notices SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_notices_updated_at_update AFTER UPDATE ON notices
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE notices SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_payments_public_id AFTER INSERT ON payments
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE payments SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_payments_updated_at_insert AFTER INSERT ON payments
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE payments SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_payments_updated_at_update AFTER UPDATE ON payments
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE payments SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_properties_public_id AFTER INSERT ON properties
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE properties SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_rooms_public_id AFTER INSERT ON rooms
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE rooms SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_rooms_updated_at_insert AFTER INSERT ON rooms
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE rooms SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_rooms_updated_at_update AFTER UPDATE ON rooms
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE rooms SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_stay_requests_public_id AFTER INSERT ON stay_requests
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE stay_requests SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_stay_requests_updated_at_insert AFTER INSERT ON stay_requests
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE stay_requests SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_stay_requests_updated_at_update AFTER UPDATE ON stay_requests
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE stay_requests SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_tenants_public_id AFTER INSERT ON tenants
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE tenants SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_tenants_updated_at_insert AFTER INSERT ON tenants
      WHEN NEW.updated_at IS NULL
      BEGIN
        UPDATE tenants SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_tenants_updated_at_update AFTER UPDATE ON tenants
      WHEN NEW.updated_at IS OLD.updated_at
      BEGIN
        UPDATE tenants SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id;
      END;

CREATE TRIGGER trg_users_public_id AFTER INSERT ON users
      WHEN NEW.public_id IS NULL
      BEGIN
        UPDATE users SET public_id = lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' ||
  substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) ||
  substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6))) WHERE id = NEW.id;
      END;
