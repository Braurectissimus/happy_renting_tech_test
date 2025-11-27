root "home#index"

resources :users, only: :index

get "users/*", to: "users#index"

resources :projects, only: :index

get "projects/*", to: "projects#index"