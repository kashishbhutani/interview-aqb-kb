class Transaction < ApplicationRecord
  STATUSES = %w[settled pending].freeze
  CATEGORIES = %w[food transport utilities entertainment health other].freeze

  validates :description, presence: true
  validates :category, inclusion: { in: CATEGORIES }
  validates :amount, presence: true
  validates :status, inclusion: { in: STATUSES }

  scope :by_category, -> (category) { where(category: category) }
end
