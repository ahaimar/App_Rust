use laravel::testing::prelude::*;

#[laravel::test]
async fn the_admin_dashboard_renders(app: Application) {
    let response = app.get("/admin").await;

    response.assert_inertia().component("Admin/Dashboard");
    response
        .assert_head()
        .title("Admin Dashboard · Laravel")
        .meta("description", "Manage users and review recent activity from the admin dashboard.")
        .meta("robots", "none");
}

#[laravel::test]
async fn admins_can_create_users(app: Application) {
    app.post("/admin/users")
        .form([
            ("name", "Taylor"),
            ("email", "Taylor@Example.com"),
            ("password", "secret123"),
            ("password_confirmation", "secret123"),
        ])
        .await
        .assert_redirect_to("/admin");

    app.assert_database_has("users", json!({ "name": "Taylor", "email": "taylor@example.com" }))
        .await;
    app.assert_database_count("users", 1).await;
}

#[laravel::test]
async fn creating_a_user_validates_input(app: Application) {
    app.post("/admin/users")
        .from("/admin")
        .form([
            ("name", ""),
            ("email", "not-an-email"),
            ("password", "short"),
            ("password_confirmation", "different"),
        ])
        .await
        .assert_redirect_back_with_errors(&["name", "email", "password"]);

    app.assert_database_empty("users").await;
}
