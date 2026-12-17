namespace StudentConnectMAUI;

public partial class FeedbackSummaryPage : ContentPage, IQueryAttributable
{
    public static event EventHandler<string>? ConfirmationSent;

    private string studentName = "";

    public FeedbackSummaryPage()
    {
        InitializeComponent();
    }

    public void ApplyQueryAttributes(
        IDictionary<string, object> query)
    {
        studentName = query.TryGetValue("StudentName", out var name)
            ? name?.ToString() ?? ""
            : "";

        string feedback = query.TryGetValue("Feedback", out var message)
            ? message?.ToString() ?? ""
            : "";

        SummaryNameLabel.Text = studentName;
        SummaryFeedbackLabel.Text = feedback;
    }

    private async void OnSendConfirmationClicked(
        object sender,
        EventArgs e)
    {
        string message =
            $"Feedback from {studentName} was submitted successfully!";

        // Send confirmation to the previous screen using an event.

        ConfirmationSent?.Invoke(this, message);

        // Return to the Feedback Screen.

        await Shell.Current.GoToAsync("..");
    }
}