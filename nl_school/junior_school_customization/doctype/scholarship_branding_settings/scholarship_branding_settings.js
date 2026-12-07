frappe.ui.form.on("Scholarship Branding Settings", {
  refresh(frm) {
    const is_admin =
      frappe.session.user === "Administrator" ||
      frappe.user.has_role("System Manager");
    if (!is_admin) {
      return;
    }

    const logo_field = frm.get_field("app_logo");
    if (logo_field && !logo_field._branding_upload_wrapped) {
      logo_field._branding_upload_wrapped = true;
      const orig_set_upload_options =
        logo_field.set_upload_options.bind(logo_field);
      logo_field.set_upload_options = function () {
        orig_set_upload_options();
        this.upload_options.make_attachments_public = 1;
        this.upload_options.allow_web_link = false;
        this.upload_options.allow_toggle_private = false;
        this.upload_options.allow_take_photo = false;
        this.upload_options.restrictions = Object.assign(
          {},
          this.upload_options.restrictions,
          {
            allowed_file_types: ["image/png", "image/jpeg", "image/webp"],
            max_file_size: 2 * 1024 * 1024,
          },
        );
      };
    }

    frm.remove_custom_button(__("Restore Default Branding"));
    frm.add_custom_button(__("Restore Default Branding"), () => {
      frm.set_value("app_title", "");
      frm.set_value("app_logo", "");
    });
  },
});
