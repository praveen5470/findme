import CustomMemberTable from "./CustomMemberTable";
export default function UserManagement() {
    return (
        <main className="p-6 min-h-screen" style={{ maxWidth: '100vw', overflow: 'hidden' }}>
            <h1 className="text-3xl font-bold mb-6">User Management</h1>
            <div style={{ maxWidth: '100%', overflow: 'hidden' }}>
                <CustomMemberTable />
            </div>
        </main>
    )
}