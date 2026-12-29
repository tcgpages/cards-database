import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エネルギーきゅうしゅう" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "さいせい" },
			cost: ["Psychic"],
			effect: { ja: "このポケモンのHPを「60」回復する。" },
		},
		{
			name: { ja: "サイコバーン" },
			damage: 110,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562551 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [150],
}

export default card
