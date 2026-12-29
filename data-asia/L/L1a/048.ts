import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オニドリル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "いっきに おおぞらまで まいあがり そこから きゅうこうかで いっきに おそいかかるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "オニスズメ" },

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "マシンガンドリル" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを5回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669962,
				tcgplayer: 608050,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669962 },
		},
	],
	rarity: "Rare",
	dexId: [22],
}

export default card
