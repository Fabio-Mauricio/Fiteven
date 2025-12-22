export default function ContactList({ data, onSelect }) {
  return (
    <div>
      <div className="w-48 max-h-[600px] overflow-y-auto p-6 bg-neutral-primary-soft">
        <h5 className="text-xl font-semibold text-heading mb-6">Contatos</h5>

        <div className="flow-root">
          <ul role="list" className="divide-y divide-default">
            {data.map((contact) => {
              if (!contact.participant) return null;

              return (
                <li
                  key={contact.participant.id}
                  className="pb-4 sm:pb-4 cursor-pointer"
                  onClick={() => onSelect(contact.chatId, contact.participantId)}
                >
                  <div className="flex items-center gap-2">
                    <div className="shrink-0">
                      <img
                        className="w-8 h-8 rounded-full"
                        src={
                          contact.participant.imageUrl &&
                          contact.participant.imageUrl.trim() !== "" &&
                          contact.participant.imageUrl !== "null" &&
                          contact.participant.imageUrl !== "undefined" &&
                          contact.participant.imageUrl !== "/uploads/undefined"
                            ? contact.participant.imageUrl.startsWith("/uploads/")
                              ? contact.participant.imageUrl
                              : `/uploads/${contact.participant.imageUrl}`
                            : "/images/default.jpg"
                        }
                        alt={contact.participant.name}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-heading truncate">
                        {contact.participant.name}
                      </p>
                      <p className="text-sm text-body truncate">
                        {contact.participant.email}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
