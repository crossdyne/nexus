FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src

COPY ["Directory.Packages.props", "Directory.Build.props", "./"]

COPY ["services/UserManagement/Nexus.UserManagement.Api/Nexus.UserManagement.Api.csproj", "services/UserManagement/Nexus.UserManagement.Api/"]
COPY ["services/UserManagement/Nexus.UserManagement.Application/Nexus.UserManagement.Application.csproj", "services/UserManagement/Nexus.UserManagement.Application/"]
COPY ["services/UserManagement/Nexus.UserManagement.Infrastructure/Nexus.UserManagement.Infrastructure.csproj", "services/UserManagement/Nexus.UserManagement.Infrastructure/"]
COPY ["services/UserManagement/Nexus.UserManagement.Domain/Nexus.UserManagement.Domain.csproj", "services/UserManagement/Nexus.UserManagement.Domain/"]

COPY ["libs/dotnet/abstractions/Shared.Abstractions/Shared.Abstractions.csproj", "libs/dotnet/abstractions/Shared.Abstractions/"]
COPY ["libs/dotnet/contracts/Shared.Contracts/Shared.Contracts.csproj", "libs/dotnet/contracts/Shared.Contracts/"]
COPY ["libs/dotnet/core/Shared.Application/Shared.Application.csproj", "libs/dotnet/core/Shared.Application/"]
COPY ["libs/dotnet/core/Shared.Kernel/Shared.Kernel.csproj", "libs/dotnet/core/Shared.Kernel/"]
COPY ["libs/dotnet/core/Shared.Logging/Shared.Logging.csproj", "libs/dotnet/core/Shared.Logging/"]
COPY ["libs/dotnet/infrastructure/Shared.Dapper/Shared.Dapper.csproj", "libs/dotnet/infrastructure/Shared.Dapper/"]
COPY ["libs/dotnet/infrastructure/Shared.EntityFramework/Shared.EntityFramework.csproj", "libs/dotnet/infrastructure/Shared.EntityFramework/"]
COPY ["libs/dotnet/infrastructure/Shared.Messaging/Shared.Messaging.csproj", "libs/dotnet/infrastructure/Shared.Messaging/"]
COPY ["libs/dotnet/infrastructure/Shared.Redis/Shared.Redis.csproj", "libs/dotnet/infrastructure/Shared.Redis/"]
COPY ["libs/dotnet/validations/Shared.Validations/Shared.Validations.csproj", "libs/dotnet/validations/Shared.Validations/"]
COPY ["libs/dotnet/web/Shared.Web/Shared.Web.csproj", "libs/dotnet/web/Shared.Web/"]

RUN dotnet restore "services/UserManagement/Nexus.UserManagement.Api/Nexus.UserManagement.Api.csproj"

COPY . .

WORKDIR "/src/services/UserManagement/Nexus.UserManagement.Api"
RUN dotnet publish -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:11.0 AS runtime
WORKDIR /app
EXPOSE 80
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Nexus.UserManagement.Api.dll"]