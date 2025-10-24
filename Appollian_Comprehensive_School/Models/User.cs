using Microsoft.AspNetCore.Identity;
namespace Appollian_Comprenhensive_School.Models
{
    public class User:IdentityUser
    {
        public string? Name { get; set; }
        public string? Location { get; set; }
        public int Phone_Number { get; set; }

    }
}
