import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "ラッキーの 産む タマゴは 栄養が たっぷり つまっている。 多くの ポケモンが 大好物だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きずをなおす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のポケモン1匹のHPを「30」回復する。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564975,
				tcgplayer: 599313,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [113],
}

export default card
