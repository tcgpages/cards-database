import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ブースター" },

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "エナジークラッシュ" },
			damage: "20+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の場のエネルギーの合計×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784242 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784242,
				tcgplayer: 612846,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [196],
}

export default card
