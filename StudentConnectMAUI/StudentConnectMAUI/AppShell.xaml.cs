namespace StudentConnectMAUI;

public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();

        Routing.RegisterRoute(
            "profile",
            typeof(StudentProfilePage));

        Routing.RegisterRoute(
            "feedback",
            typeof(FeedbackPage));

        Routing.RegisterRoute(
            "summary",
            typeof(FeedbackSummaryPage));
    }
}