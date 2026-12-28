import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くっちゃね" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPをすべて回復する。次の自分の番、このポケモンは「くっちゃね」を使えない。" },
		},
		{
			name: { ja: "ドコドコドッシン" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個、ロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668962,
				tcgplayer: 608647,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [143],
}

export default card
