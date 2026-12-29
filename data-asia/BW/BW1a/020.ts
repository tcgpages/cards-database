import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ゼブライカ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "稲妻のような 瞬発力。 ゼブライカが 全速力で 走ると 雷鳴が 響きわたる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シママ" },

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "エレキスパーク" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570010,
				tcgplayer: 600844,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570010,
				tcgplayer: 600844,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [523],
}

export default card
