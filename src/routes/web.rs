use laravel::prelude::*;

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home");
    route.get("/welcome", welcome::show);

    route.fallback(async || laravel::abort(404));
}
