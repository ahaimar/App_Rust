use laravel::inertia::{self, Page, props};

use crate::models::User;

pub async fn index() -> laravel::Result<Page> {
    let total_users = User::query().count().await?;

    Ok(inertia::render(
        "Admin/Dashboard",
        props! {
            stats => vec![
                Stat { label: "Total users".to_string(), value: total_users.to_string(), change: "Registered accounts".to_string() },
                Stat { label: "Active sessions".to_string(), value: "24".to_string(), change: "+4".to_string() },
                Stat { label: "Pending tasks".to_string(), value: "7".to_string(), change: "-2".to_string() },
                Stat { label: "System status".to_string(), value: "Healthy".to_string(), change: "All services up".to_string() },
            ],
            recentActivity => vec![
                Activity { id: 1, actor: "Ada Lovelace".to_string(), action: "Created a new project".to_string(), time: "2 min ago".to_string(), status: "Completed".to_string() },
                Activity { id: 2, actor: "Grace Hopper".to_string(), action: "Updated team permissions".to_string(), time: "18 min ago".to_string(), status: "Completed".to_string() },
                Activity { id: 3, actor: "Alan Turing".to_string(), action: "Queued a background job".to_string(), time: "1 hr ago".to_string(), status: "Pending".to_string() },
                Activity { id: 4, actor: "System".to_string(), action: "Nightly backup finished".to_string(), time: "3 hrs ago".to_string(), status: "Completed".to_string() },
            ],
        },
    ))
}

#[derive(serde::Serialize)]
struct Stat {
    label: String,
    value: String,
    change: String,
}

#[derive(serde::Serialize)]
struct Activity {
    id: u32,
    actor: String,
    action: String,
    time: String,
    status: String,
}
