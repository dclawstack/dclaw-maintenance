# Troubleshooting

Common issues and solutions for DClaw Maintenance.

## Quick Diagnostics

```bash
# Check app pods
kubectl get pods -n dclaw-maintenance

# Check logs
kubectl logs -n dclaw-maintenance deployment/dclaw-maintenance-backend

# Check database
kubectl get clusters -n dclaw-maintenance
```

## Sections

- [Common Issues](./common-issues)
- [FAQ](./faq)
