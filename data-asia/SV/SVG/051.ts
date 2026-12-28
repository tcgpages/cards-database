import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "MINAMINAMI Take",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "生まれたときから しっぽに 炎が  ともっている。 炎が 消えたとき  その 命は 終わって しまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ヒートタックル" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 745014 },
		},
	],
	regulationMark: "G",
	rarity: "Promo",
	dexId: [4],
}

export default card
