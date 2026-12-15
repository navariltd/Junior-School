from __future__ import annotations

from frappe.model.document import Document

from nl_school.branding import invalidate_branding_cache, validate_branding


class ScholarshipBrandingSettings(Document):
    def validate(self):
        validate_branding(self)

    def on_update(self):
        invalidate_branding_cache(self)
