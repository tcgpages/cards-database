import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "サクラビス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ハンテール" },

	attacks: [
		{
			name: { ja: "しびればり" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "サイコウォーター" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "おたがいの場の超エネルギーの合計×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784034,
				tcgplayer: 612509,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784034,
				tcgplayer: 612509,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [368],
}

export default card
