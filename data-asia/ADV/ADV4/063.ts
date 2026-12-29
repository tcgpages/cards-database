import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ナイトヘッド" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784265 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784265,
				tcgplayer: 612867,
			},
		},
	],
	rarity: "Rare",
	dexId: [198],
}

export default card
