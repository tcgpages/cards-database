import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "バタフリー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "はなの ミツが だいこうぶつ。 わずかな かふんで はなばたけの ばしょを さがしだすことが できる。" },
	stage: "Stage2",
	evolveFrom: { ja: "トランセル" },
	level: 36,

	attacks: [
		{
			name: { ja: "パラレルドレイン" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分のポケモン1匹からとる。" },
		},
		{
			name: { ja: "まどろむりんぷん" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。ウラなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698593,
				tcgplayer: 606820,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698593,
				tcgplayer: 606820,
			},
		},
	],
	rarity: "Rare",
	dexId: [12],
}

export default card
