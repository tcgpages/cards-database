import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "尻尾を 振り回して 相手を なぎ倒し 鋭い ツメで ズタズタに ひきさいてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564890,
				tcgplayer: 599227,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [5],
}

export default card
