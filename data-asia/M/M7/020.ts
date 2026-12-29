import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "フローゼルex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 260,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ブイゼル" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ハッスルスクリュー" },
			damage: "40+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分の手札から「マキシの熱血」を好きなだけ相手に見せて、その枚数×100ダメージ追加。その後、見せた「マキシの熱血」を山札にもどして切る。" },
		},
		{
			name: { ja: "たきのぼり" },
			damage: 150,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735185 },
		},
	],
	regulationMark: "J",
	rarity: "Double rare",
	dexId: [419],
}

export default card
