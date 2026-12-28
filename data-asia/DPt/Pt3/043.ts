import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },
	level: 48,

	attacks: [
		{
			name: { ja: "チャネリング" },
			damage: 60,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手プレイヤーは、山札からカードを2枚引く。" },
		},
		{
			name: { ja: "チャクラ" },
			damage: "10+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の手札の枚数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677592,
				tcgplayer: 607423,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677592 },
		},
	],
	rarity: "Rare",
	dexId: [308],
}

export default card
