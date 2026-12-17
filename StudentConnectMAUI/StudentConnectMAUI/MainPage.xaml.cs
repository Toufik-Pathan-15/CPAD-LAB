namespace StudentConnectMAUI;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void OnViewProfileClicked(
        object sender,
        EventArgs e)
    {
        string name = NameEntry.Text?.Trim() ?? "";
        string roll = RollEntry.Text?.Trim() ?? "";
        string department = DepartmentEntry.Text?.Trim() ?? "";

        if (string.IsNullOrWhiteSpace(name) ||
            string.IsNullOrWhiteSpace(roll) ||
            string.IsNullOrWhiteSpace(department))
        {
            DisplayAlert(
                "Required Fields",
                "Please enter all student details.",
                "OK");

            return;
        }

        // Parent-to-child communication using Bindable Properties.

        StudentInformationCard.StudentName = name;
        StudentInformationCard.RollNumber = roll;
        StudentInformationCard.Department = department;

        // Transfer data using navigation parameters.

        var parameters = new Dictionary<string, object>
        {
            { "StudentName", name },
            { "RollNumber", roll },
            { "Department", department }
        };

        Shell.Current.GoToAsync("profile", parameters);
    }

    private void OnMessageReceived(
        object? sender,
        string message)
    {
        // Child-to-parent communication using event.

        ReceivedMessageLabel.Text = message;
        MessageContainer.IsVisible = true;
    }

    private async void OnFeedbackClicked(
        object sender,
        EventArgs e)
    {
        await Shell.Current.GoToAsync("feedback");
    }
}