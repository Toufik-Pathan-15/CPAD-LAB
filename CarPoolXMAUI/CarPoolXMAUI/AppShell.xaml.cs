
using CarPoolXMAUI.Pages;

namespace CarPoolXMAUI;

public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();

        Routing.RegisterRoute(
            nameof(TripDetailsPage),
            typeof(TripDetailsPage));

        Routing.RegisterRoute(
            nameof(SettingsPage),
            typeof(SettingsPage));
    }
}
