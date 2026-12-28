import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "メレシーBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "BREAK",
	evolveFrom: { ja: "メレシー" },

	attacks: [
		{
			name: { ja: "ダイヤモンドギフト" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "自分のトラッシュからエネルギーを2枚選び、自分の闘ポケモン1匹につける。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562930,
				tcgplayer: 605397,
			},
		},
	],
	rarity: "None",
	dexId: [703],
}

export default card
