namespace StudentConnectMAUI;

public partial class StudentProfilePage : ContentPage, IQueryAttributable
{
    public StudentProfilePage()
    {
        InitializeComponent();
    }

    public void ApplyQueryAttributes(
        IDictionary<string, object> query)
    {
        string name = query.TryGetValue("StudentName", out var n)
            ? n?.ToString() ?? ""
            : "";

        string roll = query.TryGetValue("RollNumber", out var r)
            ? r?.ToString() ?? ""
            : "";

        string department = query.TryGetValue("Department", out var d)
            ? d?.ToString() ?? ""
            : "";

        StudentNameLabel.Text = name;
        RollNumberLabel.Text = roll;
        DepartmentLabel.Text = department;

        AvatarLabel.Text = string.IsNullOrWhiteSpace(name)
            ? "S"
            : name.Substring(0, 1).ToUpperInvariant();
    }

    private async void OnBackClicked(
        object sender,
        EventArgs e)
    {
        await Shell.Current.GoToAsync("..");
    }
}