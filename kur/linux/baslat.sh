#!/usr/bin/env bash
# X11 (Wayland'da XWayland) ile açar; pencerelerin yeri yalnız böyle okunabiliyor.
burasi="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; ek=()
# Bazı dağıtımlar (ör. Ubuntu 24.04) korumalı alanı engelliyor; o zaman uygulama açılabilsin diye kapatılır. Uygulama yalnız kendi dosyalarını gösterir, web sayfası açmaz.
unshare -Ur true 2>/dev/null || ek+=(--no-sandbox)
exec "$burasi/masaustu-arkadasim" --ozone-platform=x11 "${ek[@]}" "$@"
