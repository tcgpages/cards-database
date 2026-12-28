import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ミカルゲC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 58,

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
		{
			name: { ja: "とじこめる" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676471 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676471,
				tcgplayer: 608749,
			},
		},
	],
	rarity: "None",
	dexId: [442],
	suffix: "SP",
}

export default card
