export type BlockMember = {
  slug: string;
  name: string;
  websiteUrl: string;
  logoUrl: string;
};

const BLOCK_URL = 'https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center';

function isSelf(member: BlockMember): boolean {
  const slug = member.slug.toLowerCase();
  const name = member.name.toLowerCase().replace(/\s+/g, ' ').trim();
  const url = member.websiteUrl.toLowerCase();
  return (
    slug === 'what-up-doe-certified' ||
    name === 'what up doe certified' ||
    url.includes('what-up-doe-certified') ||
    url.includes('whatupdoecertified.com')
  );
}

export async function loadBlockMembers(): Promise<BlockMember[]> {
  try {
    const response = await fetch(BLOCK_URL, { cache: 'no-store' });
    if (!response.ok) return [];
    const data = (await response.json()) as {
      block?: { members?: BlockMember[] };
    };
    const members = data.block?.members ?? [];
    return members.filter(
      (member) => member.slug && member.name && member.websiteUrl && member.logoUrl && !isSelf(member),
    );
  } catch {
    return [];
  }
}
