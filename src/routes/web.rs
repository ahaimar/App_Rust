use laravel::head::{Head, Robots};
use laravel::prelude::*;

use crate::http::handlers::{admin, welcome};

pub fn routes(route: &mut Router) {
    route
        .inertia("/", "Home")
        .with_head(Head::new().title("Home").description("Explore your Laravel for Rust application, team, and local development workflow."));

    route
        .get("/welcome", welcome::show)
        .with_head(Head::new().title("Welcome").description("Get started with your new Laravel for Rust application."));

    route
        .get("/admin", admin::dashboard::index)
        .with_head(
            Head::new()
                .title("Admin Dashboard")
                .description("Manage users and review recent activity from the admin dashboard.")
                .robots(Robots::None),
        );

    route.post("/admin/users", admin::users::store);

    route.fallback(async || laravel::abort(404));
}
