The product manager asks for transactions to update automatically without a page refresh. Would you WebSockets, polling, or Server-Sent Events — and why?

I would choose Server-Sent Events as they're easy to implement, works well for one-way updates from server to client and I won't use polling as it makes repeated requests and SSE doesn't do that making it more efficient and I won't use websockets as well as they're used for bi-directional communication like chatting which is not required here.

A senior engineer proposes adding Redux to this codebase. A colleague says it is unnecessary. Where do you stand, and what would drive your decision?

I won't add redux in this app because it's very small at the moment, the data set as well as current transaction functionalities as very limited which we can achieve through react built in state management(useState, useEffect), adding redux would add complexity, if application grows in future then we will add redux for better state management.