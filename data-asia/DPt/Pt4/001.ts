import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "スピアーG" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 56,

	attacks: [
		{
			name: { ja: "しゅうげき" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "このワザのダメージは、この「スピアーG」を手札から場に出した番だけ、「40」になる。（対戦のスタートのときに出していた場合は、そのまま。）" },
		},
		{
			name: { ja: "みだれづき" },
			damage: "30×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676134,
				tcgplayer: 607655,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676134,
				tcgplayer: 607655,
			},
		},
	],
	rarity: "Common",
	dexId: [15],
	suffix: "SP",
}

export default card
