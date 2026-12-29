import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },

	attacks: [
		{
			name: { ja: "エネクレーン" },
			cost: ["Psychic"],
			effect: { ja: "自分のトラッシュの超エネルギーを2枚まで、自分のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "サイコパンチ" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669157,
				tcgplayer: 608725,
			},
		},
	],
	rarity: "None",
	dexId: [375],
}

export default card
