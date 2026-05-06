import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AdminSubmissions } from '@/components/admin-submissions'
import { AdminTasks } from '@/components/admin-tasks'

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Check if user is admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single()

  if (!profile?.is_admin) {
    redirect('/')
  }

  // Get pending submissions
  const { data: pendingSubmissions } = await supabase
    .from('user_tasks')
    .select(`
      *,
      task:tasks(*),
      user:profiles(*)
    `)
    .eq('status', 'submitted')
    .order('submitted_at', { ascending: true })

  // Get all tasks for management
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false })

  // Get stats
  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  const { count: pendingCount } = await supabase
    .from('user_tasks')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'submitted')

  const { count: completedToday } = await supabase
    .from('user_tasks')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'approved')
    .gte('reviewed_at', new Date(new Date().setHours(0, 0, 0, 0)).toISOString())

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
        <p className="text-muted-foreground">
          Review submissions and manage tasks
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {pendingCount || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Approved Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {completedToday || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="submissions">
        <TabsList>
          <TabsTrigger value="submissions">
            Pending Submissions ({pendingSubmissions?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="tasks">Manage Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="submissions" className="mt-6">
          <AdminSubmissions submissions={pendingSubmissions || []} />
        </TabsContent>

        <TabsContent value="tasks" className="mt-6">
          <AdminTasks tasks={tasks || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
