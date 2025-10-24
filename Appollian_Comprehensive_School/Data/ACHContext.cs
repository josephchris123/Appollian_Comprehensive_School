using Appollian_Comprenhensive_School.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Appollian_Comprenhensive_School.Data
{
    public class ACHContext(DbContextOptions<ACHContext> options) : IdentityDbContext<User>(options)
    {
        public virtual DbSet<User> User { get; set; }

    }
}
    