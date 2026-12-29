import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "エンブオー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "炎の あごひげを たくわえている。 パワーと スピードを 兼ね備えた 格闘の 技を 身につけている。" },
	stage: "Stage2",
	evolveFrom: { ja: "チャオブー" },

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "40+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "だいもんじ" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568895 },
		},
	],
	rarity: "None",
	dexId: [500],
}

export default card
