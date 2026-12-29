import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ブーピッグ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "バネブー" },

	attacks: [
		{
			name: { ja: "サイコブーム" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加する。" },
		},
		{
			name: { ja: "シンクロトリップ" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分と相手のエネルギーの数が同じなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784350,
				tcgplayer: 612976,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784350,
				tcgplayer: 612976,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [326],
}

export default card
