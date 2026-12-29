import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "尻尾を 振り回して 相手を なぎ倒し 鋭い ツメで ズタズタに ひきさいてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564702,
				tcgplayer: 596491,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [5],
}

export default card
