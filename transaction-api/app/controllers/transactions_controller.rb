class TransactionsController < ApplicationController
  def index
    result = params[:category] ? transactions_by_category : transactions

    render json: result
  end


  # To-Do Add Error Handling
  # Move it to service object(business logic)
  def transactions
    @transactions = Transaction.all
  end

  def transactions_by_category
    Transaction.by_category(params[:category])
  end
end
