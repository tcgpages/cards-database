import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ハリボーグ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "仲間同士で 体を ぶつけ合い 足腰を 鍛える。 自分からは 戦わない 優しい 性格。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハリマロン" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "40×",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563387,
				tcgplayer: 604109,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563387 },
		},
	],
	rarity: "Common",
	dexId: [651],
}

export default card
