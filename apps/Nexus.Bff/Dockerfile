FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src

COPY ["Directory.Packages.props", "Directory.Build.props", "./"]

COPY ["apps/Nexus.Bff/Nexus.Bff.csproj", "apps/Nexus.Bff/"]
COPY ["libs/dotnet/abstractions/Shared.Abstractions/Shared.Abstractions.csproj", "libs/dotnet/abstractions/Shared.Abstractions/"]
COPY ["libs/dotnet/contracts/Shared.Contracts/Shared.Contracts.csproj", "libs/dotnet/contracts/Shared.Contracts/"]
COPY ["libs/dotnet/core/Shared.Application/Shared.Application.csproj", "libs/dotnet/core/Shared.Application/"]
COPY ["libs/dotnet/core/Shared.Kernel/Shared.Kernel.csproj", "libs/dotnet/core/Shared.Kernel/"]
COPY ["libs/dotnet/core/Shared.Logging/Shared.Logging.csproj", "libs/dotnet/core/Shared.Logging/"]
COPY ["libs/dotnet/infrastructure/Shared.Messaging/Shared.Messaging.csproj", "libs/dotnet/infrastructure/Shared.Messaging/"]
COPY ["libs/dotnet/infrastructure/Shared.Redis/Shared.Redis.csproj", "libs/dotnet/infrastructure/Shared.Redis/"]
COPY ["libs/dotnet/validations/Shared.Validations/Shared.Validations.csproj", "libs/dotnet/validations/Shared.Validations/"]
COPY ["libs/dotnet/web/Shared.Web/Shared.Web.csproj", "libs/dotnet/web/Shared.Web/"]

RUN dotnet restore "apps/Nexus.Bff/Nexus.Bff.csproj"

COPY . .

WORKDIR "/src/apps/Nexus.Bff"
RUN dotnet publish -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:11.0 AS runtime
WORKDIR /app
EXPOSE 80
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Nexus.Bff.dll"]