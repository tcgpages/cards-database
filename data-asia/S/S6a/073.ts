import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "ブースターV" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "もえるいぶき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "しゃくねつのはしら" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570535 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [136],
}

export default card
