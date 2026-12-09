import { permanentRedirect } from 'next/navigation';

export default function LegacyPurrVerifyRedirectPage() {
  permanentRedirect('/work/veriflow-mcp');
}
