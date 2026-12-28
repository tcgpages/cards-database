import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "サイドン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "サイホーン" },

	attacks: [
		{
			name: { ja: "つのドリル" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ハイパーテール" },
			damage: "50+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手がポケパワー・ポケボディーを持っているなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784063 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784063,
				tcgplayer: 612524,
			},
		},
	],
	rarity: "Rare",
	dexId: [112],
}

export default card
