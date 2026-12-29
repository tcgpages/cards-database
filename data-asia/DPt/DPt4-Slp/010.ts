import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "べつせかいへの あなを あけて そこから あめを ふらしていた。 そのため ほうさくのかみ とされる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },
	level: 45,

	attacks: [
		{
			name: { ja: "かくさんレーザー" },
			cost: ["Metal"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675974 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675974,
				tcgplayer: 609412,
			},
		},
	],
	rarity: "None",
	dexId: [437],
}

export default card
