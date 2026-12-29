import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ジュプトル" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "キモリ" },
	level: 23,

	attacks: [
		{
			name: { ja: "しっぽをゆらす" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "60×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690547,
				tcgplayer: 609084,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690547,
				tcgplayer: 609084,
			},
		},
	],
	rarity: "None",
	dexId: [253],
}

export default card
