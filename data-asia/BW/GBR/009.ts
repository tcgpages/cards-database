import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "しっぽで お互いの 体を なでて あいさつ。 しっぽの 手入れを 欠かさず いつも きれいにしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604868,
				cardmarket: 568966,
			},
		},
	],
	rarity: "None",
	dexId: [572],
}

export default card
