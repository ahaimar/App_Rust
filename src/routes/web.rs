use laravel::prelude::*;

use crate::http::handlers::{admin, welcome};

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home");
    route.get("/welcome", welcome::show);
    route.get("/admin", admin::dashboard::index);
    route.post("/admin/users", admin::users::store);

    route.fallback(async || laravel::abort(404));
}
