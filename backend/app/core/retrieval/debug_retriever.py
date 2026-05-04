from app.services.rag_service import RAGService

rag = RAGService()

rag.build_index_from_file("data/raw/PAYROLLSYS.cbl")

while True:
    user_query = input("\nAsk a question (type 'exit' to quit): ")

    if user_query.lower() == "exit":
        break

    response = rag.ask(user_query)

    print("\nFINAL ANSWER:\n")
    print(response)