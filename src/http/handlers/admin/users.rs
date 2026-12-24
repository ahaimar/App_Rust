use laravel::hash::Password;
use laravel::inertia;
use laravel::model::create;
use laravel::prelude::*;

use crate::models::User;

#[laravel::input]
#[validate(anyone)]
pub struct StoreUser {
    #[validate(required, max_length(255))]
    name: String,
    #[transform(lowercase)]
    #[validate(required, email, unique(User::email))]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
}

pub async fn store(Valid(form): Valid<StoreUser>) -> laravel::Result<Redirect> {
    create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    inertia::flash("toast", format!("{} was added as a user.", form.name))?;

    Ok(Redirect::to("/admin"))
}
