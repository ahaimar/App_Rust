use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_renders(app: Application) {
    let response = app.get("/").await;

    response.assert_inertia().component("Home");
    response
        .assert_head()
        .title("Home · Laravel")
        .meta("description", "Explore your Laravel for Rust application, team, and local development workflow.")
        .meta("og:type", "website")
        .meta("og:site_name", "Laravel")
        .meta("twitter:card", "summary")
        .link("canonical", "http://localhost:8000");
}
