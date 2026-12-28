import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "シードラ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ひれの さきから どくを ぶんぴつ。 ひれや ほねは かんぽうやくの ざいりょうとして ちょうほうされる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タッツー" },

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ひれカッター" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669010,
				tcgplayer: 608807,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669010 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669010,
				tcgplayer: 608888,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669010 },
		},
	],
	rarity: "Common",
	dexId: [117],
}

export default card
