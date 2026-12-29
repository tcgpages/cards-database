import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "お互いの しっぽで 相手を とことん きれいに してあげるのが チラーミィ同士の あいさつ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スイープビンタ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567616,
				tcgplayer: 602842,
			},
		},
	],
	rarity: "Common",
	dexId: [572],
}

export default card
